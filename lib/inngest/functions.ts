import { inngest } from './client';
import { prisma } from '../prisma';
import { runMultiAgentMealPlan } from '../agents/orchestrator';
import { redis } from '../upstash';

// Inngest Background Function to compile the Meal Prep Batch Plan via Multi-Agent System
export const compileBatchPlan = inngest.createFunction(
  { id: 'compile-batch-plan', triggers: [{ event: 'culinary/batch.compile' }] },
  async ({ event, step }: { event: any; step: any }) => {
    const { planId, ingredients, days, dietary, cookingLevel, userId } = event.data;

    console.log(`🤖 [Queue Worker] Starting Multi-Agent batch plan compile for plan: ${planId}`);

    // Helper: Title Case
    const toTitleCase = (str: string) => {
      return str.replace(
        /\w\S*/g,
        text => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
      );
    };

    const formattedIngredients = ingredients.map((i: string) => toTitleCase(i));

    // Run the multi-agent recipe planning, compilation, and safety audit pipeline
    const finalState = await step.run('run-multi-agent-pipeline', async () => {
      const state = await runMultiAgentMealPlan(
        {
          planId,
          ingredients,
          days,
          dietary,
          cookingLevel,
          userId,
          isValid: false,
          violationsCount: 0,
        },
        async (stepName) => {
          // Write current executing agent step to Redis for real-time polling updates
          await redis.set(`job:status:${planId}`, stepName, { ex: 300 });
        }
      );

      if (!state.draftPlan) {
        throw new Error('Multi-Agent pipeline failed to produce a recipe draft plan');
      }

      return state.draftPlan;
    });

    // Save final audited batch plan to database as a step
    await step.run('save-plan-to-db', async () => {
      const created = await prisma.batchPlan.create({
        data: {
          id: planId,
          batch_title: finalState.batch_title,
          total_prep_time: finalState.total_prep_time,
          build_phase: finalState.build_phase,
          runtime_phase: finalState.runtime_phase,
          storage_tip: finalState.storage_tip,
          ingredients: formattedIngredients,
          days,
          cookingLevel,
          userId: userId,
        }
      });

      console.log(`💾 [Queue Worker] Multi-agent batch plan successfully saved. ID: ${created.id}`);
      
      // Clean up redis job progress state
      await redis.del(`job:status:${planId}`);

      return { success: true };
    });

    return { planId, success: true };
  }
);

import { AgentState } from './types';
import { runPlanner } from './planner';
import { runCompiler } from './compiler';
import { runAuditor } from './auditor';

export async function runMultiAgentMealPlan(
  initialState: AgentState,
  onStepUpdate?: (stepName: string, state: AgentState) => Promise<void>
): Promise<AgentState> {
  let state = { ...initialState };

  // Step 1: Run Planner
  if (onStepUpdate) await onStepUpdate('planner', state);
  const plannerResult = await runPlanner(state);
  state = { ...state, ...plannerResult };

  // Step 2: Loop Compiler and Auditor
  const maxRetries = 3;
  state.violationsCount = 0;
  state.isValid = false;

  while (state.violationsCount < maxRetries && !state.isValid) {
    if (onStepUpdate) {
      if (state.violationsCount > 0) {
        await onStepUpdate(`critic_retry_${state.violationsCount}`, state);
      } else {
        await onStepUpdate('compiler', state);
      }
    }

    // Run Compiler
    const compilerResult = await runCompiler(state);
    state = { ...state, ...compilerResult };

    if (onStepUpdate) await onStepUpdate('auditor', state);

    // Run Auditor
    const auditorResult = await runAuditor(state as Required<AgentState>);
    state = { ...state, ...auditorResult };

    if (state.isValid) {
      console.log('🎉 [Orchestrator] Multi-agent verification loop successfully passed all criteria.');
      break;
    }

    // Increments violation attempt if failed validation
    state.violationsCount += 1;
    console.log(`🔄 [Orchestrator] Self-correction loop triggered. Retry attempt ${state.violationsCount} of ${maxRetries}`);
  }

  if (!state.isValid) {
    console.warn('⚠️ [Orchestrator] Max retries reached. Plan compiled but validation failed to clear constraints. Returning best effort.');
  }

  if (onStepUpdate) await onStepUpdate('completed', state);

  return state;
}

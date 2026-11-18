// Synthetic test fixture only: exercise review lifecycle without asserting scientific accuracy.
import { statementSourceIds } from '../../src/bioproblem/explanation_review.ts';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { methodPreparationStatus } from '../../src/bioproblem/method_assessment.ts';
export async function recordFixtureMethodAssessments(call, problemId, contextVersion) {
  // Do not reconcile async results as a side effect of arranging this fixture.
  const state=JSON.parse(readFileSync(resolve(import.meta.dirname,'../../.bioproblem/workspaces',problemId,'problem.json'),'utf8'));
  for(const paperAgentId of methodPreparationStatus(state).missingPaperAgentIds){
    await call('bioproblem_record_method_assessment',{problemId,paperAgentId,contextVersion,assessment:{
      assessmentStatus:'complete',checkedSources:['methods','availability','supplements','implementation'].map(kind=>({kind,
        source:'synthetic:structural-fixture',locator:'Fixture source inventory',status:'inspected',observation:'Synthetic only; no scientific method assertion'})),
      operations:[],summary:'Synthetic resource-only fixture; not a scientific assessment.'}});
  }
}
export async function recordFixtureReviews(call, input) {
  await recordFixtureMethodAssessments(call,input.problemId,input.contextVersion);
  const reviews = input.statements.map(statement => ({ statement, initialText: statement.text,
    sourceChecks: [...new Set(Object.values(statementSourceIds(statement)).flat())].map(sourceRecordId => ({
      sourceRecordId, observation: 'Synthetic fixture observation', comparator: 'Synthetic fixture comparator',
      readout: 'Synthetic fixture readout', statisticalMeaning: 'Fixture has no scientific validation', scope: 'Synthetic fixture scope',
      verdict: 'boundary', reason: 'This helper tests record binding only' })), revisionReason: 'Retain fixture text for structural testing',
    recheckedText: statement.text, recheckReason: 'Exact synthetic text checked', limitations: ['Synthetic structural fixture'] }));
  await call('bioproblem_record_explanation_review', { problemId: input.problemId, contextVersion: input.contextVersion, reviews });
}

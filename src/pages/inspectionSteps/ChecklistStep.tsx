import { checklistTemplate } from '../../data/checklist';
import { ChecklistItem } from '../../components/inspection/ChecklistItem';
import { EducationalTip } from '../../components/common/EducationalTip';
import type { ChecklistResult, Inspection } from '../../types/domain';

export function ChecklistStep({
  inspection,
  onAnswer,
}: {
  inspection: Inspection;
  onAnswer: (itemCode: string, result: ChecklistResult, note?: string) => void;
}) {
  return (
    <div className="flex flex-column gap-3">
      <EducationalTip>
        This checklist mirrors the kind of visual checks a real ground crew performs before
        photographing evidence. Mark each item Pass, Issue, or N/A.
      </EducationalTip>
      {checklistTemplate.map((template) => {
        const answer = inspection.checklist.find((c) => c.itemCode === template.code)!;
        return (
          <ChecklistItem
            key={template.code}
            template={template}
            answer={answer}
            onChange={(result, note) => onAnswer(template.code, result, note)}
          />
        );
      })}
    </div>
  );
}

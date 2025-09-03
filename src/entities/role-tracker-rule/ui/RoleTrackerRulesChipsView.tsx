import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import type { FC } from 'react';
import { BaseChip } from '@/shared/ui/chip';
import { ChipsView } from '@/shared/ui/views';
import { getRoleTrackerRuleTitle } from '@/entities/role-tracker-rule/libs';

type Props = {
  roleTrackerRules: RoleTrackerRule[];
};

export const RoleTrackerRulesChipsView: FC<Props> = ({ roleTrackerRules }) => {
  if (roleTrackerRules.length === 0) {
    return <BaseChip label={'No tracker rules'} color={'default'} />;
  }

  return (
    <ChipsView>
      {roleTrackerRules.map((rule) => (
        <BaseChip
          key={rule.id}
          label={`${getRoleTrackerRuleTitle(rule)}`}
          color={'default'}
        />
      ))}
    </ChipsView>
  );
};

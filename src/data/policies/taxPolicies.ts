import { Policy } from '../../types';
import { initialTaxes } from '../taxes';

export const taxPolicies: Policy[] = initialTaxes.map(tax => {
  const isEnacted = tax.initialRate > 0;
  return {
    id: tax.id,
    title: tax.name,
    description: tax.description + (tax.initialRate > 0 ? ` (Mevcut Oran: %${tax.initialRate})` : ''),
    category: 'Vergiler',
    isImplemented: isEnacted,
    type: isEnacted ? 'Mevcut' : 'Yeni',
    iconName: 'Percent'
  };
});

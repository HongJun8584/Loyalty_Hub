import { useState } from 'react';
import TemplateSelector from '../TemplateSelector';

export default function TemplateSelectorExample() {
  const [selected, setSelected] = useState('classic');

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Choose Your Template</h3>
      <TemplateSelector selectedId={selected} onSelect={setSelected} />
      <p className="text-sm text-muted-foreground mt-4">Selected: {selected}</p>
    </div>
  );
}

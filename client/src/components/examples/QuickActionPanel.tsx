import QuickActionPanel from '../QuickActionPanel';

export default function QuickActionPanelExample() {
  return (
    <div className="p-6 max-w-md">
      <QuickActionPanel 
        onAction={(action) => console.log('Action executed:', action)}
      />
    </div>
  );
}

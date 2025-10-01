import TaskCard from '../TaskCard';

export default function TaskCardExample() {
  return (
    <div className="p-6 max-w-md space-y-4">
      <TaskCard
        title="Share on social media"
        description="Share our latest promotion on your favorite social platform"
        rewardType="points"
        rewardAmount={50}
        actionType="share"
        frequency="daily"
        onComplete={() => console.log('Task completed')}
      />
      <TaskCard
        title="Watch our video"
        description="Learn about our new product line in this 2-minute video"
        rewardType="stamps"
        rewardAmount={1}
        actionType="watch"
        frequency="once"
        onComplete={() => console.log('Task completed')}
      />
    </div>
  );
}

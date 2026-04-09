import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ShareTools() {
  return (
    <Button variant="outline" size="sm" className="gap-2 text-xs font-medium">
      <Share2 className="w-3.5 h-3.5" />
      Generate Share Card
    </Button>
  );
}
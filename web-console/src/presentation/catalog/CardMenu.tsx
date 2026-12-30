import { useRef, useState, type ComponentProps } from 'react';
import { MoreHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Menu } from '../primitives/Menu';
import { catalogCss } from './catalogCss';

export type CardMenuItems = ComponentProps<typeof Menu>['items'];

export function CardMenu({ label, items, onSelect }: { label: string; items: CardMenuItems; onSelect: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const opened = useRef({ items, onSelect });
  if (!open) opened.current = { items, onSelect };
  return <Menu open={open} onClose={() => setOpen(false)} align="end" autoFocus items={opened.current.items}
    onSelect={id => { setOpen(false); opened.current.onSelect(id); }}
    anchor={<Button type="button" variant="ghost" size="icon-sm" className={catalogCss.dots} aria-label={label} aria-haspopup="menu" aria-expanded={open}
      onClick={() => setOpen(value => !value)}><MoreHorizontalIcon className="size-4 text-muted-foreground" aria-hidden="true" /></Button>} />;
}

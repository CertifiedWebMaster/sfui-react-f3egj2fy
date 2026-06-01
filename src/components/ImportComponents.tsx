import {
  SfAccordionItem,
  SfButton,
  SfIconChevronLeft,
  SfLink,
} from '@storefront-ui/react';
import classNames from 'classnames';
import { useState } from 'react';
import { CTA } from './CTA';

const accordionItem = {
  id: 'acc-1',
  summary: 'Where is my order?',
  details:
    'We will inform you about the expected delivery time of your order in checkout and in your order confirmation email.',
};

export const ImportComponents = () => {
  const [active, setActive] = useState<string | null>(null);

  const isOpen = (id: string) => id === active;

  const handleToggle = (id: string) => (open: boolean) => {
    if (open) {
      setActive(id);
    } else if (isOpen(id)) {
      setActive(null);
    }
  };
  return (
    <div className="flex flex-col border-t p-4 gap-4">
      <div className="flex flex-col justify-center items-center gap-4">
        <p className="typography-headline-3">Import Components</p>
        <CTA
          first={
            <SfButton type="button" size="sm">
              Click me!
            </SfButton>
          }
          second={
            <SfButton type="button" size="sm">
              No, click me!
            </SfButton>
          }
        />
      </div>
      <SfAccordionItem
        className="w-full m-auto md:w-3/4"
        summary={
          <div className="flex justify-between p-4 font-medium hover:bg-neutral-100 active:neutral-100">
            <p>{accordionItem.summary}</p>
            <SfIconChevronLeft
              className={classNames('text-neutral-500', {
                'rotate-90': isOpen('0'),
                '-rotate-90': !isOpen('0'),
              })}
            />
          </div>
        }
        onToggle={handleToggle('0')}
        open={isOpen('0')}
      >
        <p className="p-4">{accordionItem.details}</p>
      </SfAccordionItem>
    </div>
  );
};

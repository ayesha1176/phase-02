import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface CallToActionProps {
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  centered?: boolean;
}

const CallToAction: React.FC<CallToActionProps> = ({
  title,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  centered = false
}) => {
  return (
    <section className={`py-16 ${centered ? 'text-center' : ''}`}>
      <div className="container px-4 mx-auto">
        <div className={`${centered ? 'max-w-3xl mx-auto text-center' : 'max-w-4xl'} space-y-6`}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{description}</p>

          <div className={`flex flex-col sm:flex-row gap-4 ${centered ? 'justify-center' : 'justify-start'}`}>
            <Button size="lg" asChild>
              <Link href={primaryButtonLink}>{primaryButtonText}</Link>
            </Button>

            {secondaryButtonText && secondaryButtonLink && (
              <Button variant="outline" size="lg" asChild>
                <Link href={secondaryButtonLink}>{secondaryButtonText}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
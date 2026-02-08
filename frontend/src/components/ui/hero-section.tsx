import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  description?: string;
  variant?: 'default' | 'centered' | 'minimal';
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  description,
  variant = 'default'
}) => {
  const isCentered = variant === 'centered';
  const isMinimal = variant === 'minimal';

  return (
    <section className={`py-12 md:py-20 ${isCentered ? 'text-center' : ''}`}>
      <div className="container px-4 mx-auto">
        <div className={`${isCentered ? 'max-w-3xl mx-auto' : 'max-w-5xl'} ${isMinimal ? 'space-y-4' : 'space-y-6'}`}>
          <div className="space-y-4">
            <h1 className={`text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl ${isMinimal ? 'text-3xl sm:text-4xl' : ''}`}>
              {title}
            </h1>
            <p className={`text-xl text-muted-foreground ${isMinimal ? 'text-lg' : 'text-xl'}`}>
              {subtitle}
            </p>
            {description && (
              <p className="text-base text-muted-foreground max-w-2xl">
                {description}
              </p>
            )}
          </div>

          <div className={`${isCentered ? 'flex justify-center' : 'flex flex-col sm:flex-row gap-4'} mt-6`}>
            <Button size={isMinimal ? "default" : "lg"} asChild>
              <Link href={ctaLink}>{ctaText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
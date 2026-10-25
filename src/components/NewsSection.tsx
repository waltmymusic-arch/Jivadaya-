import React from 'react';
import { NewsArticle } from '../types';
import { BridgeDemosSection } from './BridgeDemosSection';

interface NewsSectionProps {
  onOpenArticle?: (article: NewsArticle) => void;
  onNavigateToStore?: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onOpenArticle, onNavigateToStore }) => {
  return (
    <section id="news" className="relative bg-[#FFFDFB] text-stone-900">
      <BridgeDemosSection
        onNavigateToStore={onNavigateToStore}
        onOpenArticle={onOpenArticle}
      />
    </section>
  );
};

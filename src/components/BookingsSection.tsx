import React from 'react';
import { RoshanWorkSection } from './RoshanWorkSection';

/**
 * Bookings page: just the immersive bookings showcase (cards + detail pop-up).
 * The "Auspicious Pūjā & Sthapanam" intro, the "Choose your ceremony" selector and the reservation
 * form that used to sit below it were removed on request.
 */
export const BookingsSection: React.FC = () => {
  return (
    <div className="bg-[#FAF5EB] text-stone-900 relative min-h-screen overflow-x-clip">
      <RoshanWorkSection />
    </div>
  );
};

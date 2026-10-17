import type React from 'react';
import { Book } from '../types';

export type AnimationTarget = 'cart' | 'library';

export interface FlyingBookPayload {
  id: string;
  book: Book;
  startX: number;
  startY: number;
  target: AnimationTarget;
}

type Listener<T> = (data: T) => void;

class CartAnimationManager {
  private flyListeners: Listener<FlyingBookPayload>[] = [];
  private impactListeners: Listener<{ book: Book; count: number }>[];
  private preparingListeners: Listener<boolean>[] = [];
  
  private libraryImpactListeners: Listener<{ book: Book }>[];
  private libraryPreparingListeners: Listener<boolean>[] = [];

  constructor() {
    this.impactListeners = [];
    this.libraryImpactListeners = [];
  }

  // Register listener for new flying book
  onFly(listener: Listener<FlyingBookPayload>) {
    this.flyListeners.push(listener);
    return () => {
      this.flyListeners = this.flyListeners.filter((l) => l !== listener);
    };
  }

  // Register listener for cart impact/arrival
  onImpact(listener: Listener<{ book: Book; count: number }>) {
    this.impactListeners.push(listener);
    return () => {
      this.impactListeners = this.impactListeners.filter((l) => l !== listener);
    };
  }

  // Register listener for library impact/arrival
  onLibraryImpact(listener: Listener<{ book: Book }>) {
    this.libraryImpactListeners.push(listener);
    return () => {
      this.libraryImpactListeners = this.libraryImpactListeners.filter((l) => l !== listener);
    };
  }

  // Register listener for when cart button in header should immediately prepare/show
  onPreparing(listener: Listener<boolean>) {
    this.preparingListeners.push(listener);
    return () => {
      this.preparingListeners = this.preparingListeners.filter((l) => l !== listener);
    };
  }

  // Register listener for when library heart button in header should prepare/show
  onLibraryPreparing(listener: Listener<boolean>) {
    this.libraryPreparingListeners.push(listener);
    return () => {
      this.libraryPreparingListeners = this.libraryPreparingListeners.filter((l) => l !== listener);
    };
  }

  // Trigger flying book to cart or library
  triggerFly(
    book: Book,
    origin?: { x: number; y: number } | MouseEvent | React.MouseEvent | React.SyntheticEvent | any,
    target: AnimationTarget = 'cart'
  ) {
    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;

    try {
      if (origin) {
        if (origin.currentTarget && typeof origin.currentTarget.getBoundingClientRect === 'function') {
          const rect = origin.currentTarget.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            startX = rect.left + rect.width / 2;
            startY = rect.top + rect.height / 2;
          }
        } else if (origin.target && typeof origin.target.getBoundingClientRect === 'function') {
          const rect = origin.target.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            startX = rect.left + rect.width / 2;
            startY = rect.top + rect.height / 2;
          }
        } else if (typeof origin.clientX === 'number' && origin.clientX > 0) {
          startX = origin.clientX;
          startY = origin.clientY || window.innerHeight / 2;
        } else if (typeof origin.x === 'number' && origin.x > 0) {
          startX = origin.x;
          startY = origin.y || window.innerHeight / 2;
        }
      }
    } catch (e) {
      console.warn('Could not compute precise origin coordinate:', e);
    }

    // Immediately signal header
    if (target === 'library') {
      this.libraryPreparingListeners.forEach((l) => {
        try { l(true); } catch (e) {}
      });
    } else {
      this.preparingListeners.forEach((l) => {
        try { l(true); } catch (e) {}
      });
    }

    const payload: FlyingBookPayload = {
      id: `fly-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      book,
      startX,
      startY,
      target,
    };

    this.flyListeners.forEach((l) => {
      try { l(payload); } catch (e) {}
    });
  }

  triggerFlyToLibrary(
    book: Book,
    origin?: { x: number; y: number } | MouseEvent | React.MouseEvent | React.SyntheticEvent | any
  ) {
    this.triggerFly(book, origin, 'library');
  }

  // Signal arrival at cart
  signalImpact(book: Book, count: number = 1) {
    this.impactListeners.forEach((l) => {
      try { l({ book, count }); } catch (e) {}
    });
  }

  // Signal arrival at library
  signalLibraryImpact(book: Book) {
    this.libraryImpactListeners.forEach((l) => {
      try { l({ book }); } catch (e) {}
    });
  }
}

export const cartAnimationManager = new CartAnimationManager();

'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Testimonial {
  id: number;
  name: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ruchir Bansal",
    quote: "I'm so grateful to my JEET SARTHI mentors. They didn't just guide me academically — they treated my success as their own. My senior mentor gave me the right strategy, while my junior mentor checked on me daily and kept me disciplined. It felt like having a support system that truly cared, and my preparation level has improved tremendously."
  },
  {
    id: 2,
    name: "Amaiya Singhal",
    quote: "The one-on-one mentorship at JEET SARTHI helped me balance school with NEET prep. My mentor taught me how to study smarter, attempt tests strategically, and stay consistent. With constant check-ins and motivation, I could see my scores improve. Every aspirant should have this kind of personalized mentorship."
  },
  {
    id: 3,
    name: "Namrata Jha",
    quote: "JEET SARTHI mentors helped me solve problems faster and manage my time better. I loved how my junior mentor kept me on track with regular tasks, while my senior mentor showed me exam strategies that really worked. Their constant guidance and motivation made me feel confident and stress-free about my preparation."
  },
  {
    id: 4,
    name: "Arjun Mehta",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: 5,
    name: "Priya Sharma",
    quote: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis."
  },
  {
    id: 6,
    name: "Rahul Kumar",
    quote: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur."
  },
  {
    id: 7,
    name: "Sneha Patel",
    quote: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia."
  },
  {
    id: 8,
    name: "Vikram Singh",
    quote: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus."
  },
  {
    id: 9,
    name: "Anjali Gupta",
    quote: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis."
  },
  {
    id: 10,
    name: "Karan Verma",
    quote: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem."
  },
  {
    id: 11,
    name: "Divya Reddy",
    quote: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis."
  },
  {
    id: 12,
    name: "Rohan Kapoor",
    quote: "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus."
  }
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        <svg
          className="w-16 h-16 mb-6 transition-colors duration-300"
          viewBox="0 0 30 30"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
          <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
          <g id="SVGRepo_iconCarrier">
            <path
              fill={isHovered ? "#10B981" : "#3B82F6"}
              d="M22.5 5c-1.43 0-2.85.62-3.88 1.625C17.585 7.635 17 8.99 17 10.5c0 1.39.616 2.673 1.332 3.766.714 1.09 1.558 2.03 2.26 3.023.406.573.766 1.163 1.02 1.784.256.62.405 1.287.388 1.926-.032 1.223-.728 2.428-1.766 3.076-.447.278-.187 1.02.358.916 2.647-.5 5.093-1.95 6.8-4.035C29.096 18.872 30 16.194 30 13.5c0-2-.64-4.184-1.965-5.826-.663-.82-1.494-1.513-2.45-1.987C24.632 5.213 23.576 5 22.5 5zm0 1c.902 0 1.827.18 2.64.584.815.404 1.54 1 2.118 1.717C28.414 9.733 29 11.528 29 13.5c0 2.452-.83 4.924-2.383 6.822-1.114 1.362-2.64 2.287-4.273 2.95.398-.683.635-1.47.656-2.272.02-.81-.167-1.586-.463-2.307-.296-.72-.697-1.373-1.13-1.982-.744-1.052-1.578-1.987-2.237-2.993-.657-1.003-1.17-2.1-1.17-3.217 0-1.158.48-2.344 1.316-3.16.84-.82 2-1.34 3.184-1.34zm-17-1c-1.43 0-2.85.62-3.88 1.625C.585 7.635 0 8.99 0 10.5c0 1.39.616 2.673 1.332 3.766.714 1.09 1.558 2.03 2.26 3.023.406.573.766 1.163 1.02 1.784.256.62.405 1.287.388 1.926-.032 1.223-.728 2.428-1.766 3.076-.447.278-.187 1.02.358.916 2.647-.5 5.093-1.95 6.8-4.035C12.096 18.872 13 16.194 13 13.5c0-2-.64-4.184-1.965-5.826-.663-.82-1.494-1.513-2.45-1.987C7.632 5.213 6.576 5 5.5 5zm0 1c.902 0 1.827.18 2.64.584.815.404 1.54 1 2.118 1.717C11.414 9.733 12 11.528 12 13.5c0 2.452-.83 4.924-2.383 6.822-1.114 1.362-2.64 2.287-4.273 2.95.398-.683.635-1.47.656-2.272.02-.81-.167-1.586-.463-2.307-.296-.72-.697-1.373-1.13-1.982-.744-1.052-1.578-1.987-2.237-2.993C1.513 12.714 1 11.617 1 10.5c0-1.158.48-2.344 1.316-3.16.84-.82 2-1.34 3.184-1.34z"
            ></path>
          </g>
        </svg>
        <p className="text-gray-700 text-base leading-relaxed mb-8">
          {testimonial.quote}
        </p>
      </div>
      <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
    </div>
  );
};

const TestimonialCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const cardsPerView = 3;
  const totalGroups = Math.ceil(testimonials.length / cardsPerView);

  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalGroups);
    }, 5000);
  };

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [totalGroups]);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = clientX - startX;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 100;
    if (dragOffset > threshold && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (dragOffset < -threshold && currentIndex < totalGroups - 1) {
      setCurrentIndex(currentIndex + 1);
    }

    setDragOffset(0);
    resetAutoPlay();
  };

  const getCurrentTestimonials = () => {
    const start = currentIndex * cardsPerView;
    return testimonials.slice(start, start + cardsPerView);
  };

  const handleIndicatorClick = (index: number) => {
    setCurrentIndex(index);
    resetAutoPlay();
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div
        ref={containerRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 transition-transform duration-300"
          style={{
            transform: isDragging ? `translateX(${dragOffset}px)` : 'translateX(0)',
          }}
        >
          {getCurrentTestimonials().map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
      
      <div className="flex justify-start gap-3">
        {Array.from({ length: totalGroups }).map((_, index) => (
          <button
            key={index}
            onClick={() => handleIndicatorClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-green-500 w-8'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
import { useState, useEffect } from "react";

export const useIntersectionObserver = () => {
    const [hasAnimated, setHasAnimated] = useState({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const sectionName = entry.target.id.replace('-', '');
                    // Only animate if it hasn't been animated before
                    if (entry.isIntersecting && !hasAnimated[sectionName]) {
                        setHasAnimated(prev => ({
                            ...prev,
                            [sectionName]: true
                        }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('[id]').forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, [hasAnimated]);

    return hasAnimated;
};
import { useEffect, useState } from "react"


export const useScrollSpy = (sectionIds, offset = 100) => {
    const [activeScstion, setActiveScstion] = useState('');

    useEffect(() => {
        const handleScroll = () =>{
            const scrollPosition = window.scrollY + offset;

            // Find the current section
            for (let i = sectionIds.length -1; i >= 0; i--) {
                const section = document.getElementById(sectionIds[i]);
                if(section){
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;

                    if(scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight){
                        setActiveScstion(sectionIds[i]);
                        break
                    }
                }
            }
            // Find the current section
        }
        handleScroll();

        window.addEventListener('scroll', handleScroll,{passive: true});

        return () =>{
            window.removeEventListener('scroll', handleScroll);
        };
    },[sectionIds, offset]);

    return activeScstion;
}
// smooth scroll to a section
export const scrollToSection = (sectionId, offset = 80) => {
    const section = document.getElementById(sectionId);
    if(section) {
        const top = section.offsetTop - offset;
        window.scrollTo({
            top,
            behavior: 'smooth'
        });
    }
};
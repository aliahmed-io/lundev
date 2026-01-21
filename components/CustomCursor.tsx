"use client";

import { useEffect, useState, useRef, useCallback } from "react";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [hoverText, setHoverText] = useState("");
    const [isTextInput, setIsTextInput] = useState(false);
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const animationRef = useRef<number | null>(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });

    const updateCursor = useCallback(() => {
        const { x, y } = mousePos.current;

        // Cursor dot - instant follow
        if (cursorRef.current) {
            cursorRef.current.style.left = `${x - 4}px`;
            cursorRef.current.style.top = `${y - 4}px`;
        }

        // Ring - smooth follow
        const ringSpeed = 0.12;
        ringPos.current.x += (x - ringPos.current.x) * ringSpeed;
        ringPos.current.y += (y - ringPos.current.y) * ringSpeed;

        if (ringRef.current) {
            ringRef.current.style.left = `${ringPos.current.x - 20}px`;
            ringRef.current.style.top = `${ringPos.current.y - 20}px`;
        }

        animationRef.current = requestAnimationFrame(updateCursor);
    }, []);

    useEffect(() => {
        // Check for touch device - don't show custom cursor
        const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) return;

        const handleMouseMove = (e: MouseEvent) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseEnter = () => setIsVisible(true);
        const handleMouseLeave = () => setIsVisible(false);

        // Check if hovering over text input
        const handleElementHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const tagName = target.tagName.toLowerCase();
            const isInput = tagName === "input" || tagName === "textarea" || target.isContentEditable;
            setIsTextInput(isInput);
        };

        // Add hover effects for interactive elements
        const setupHoverListeners = () => {
            // Buttons and links
            document.querySelectorAll("a, button, [role='button']").forEach((el) => {
                el.addEventListener("mouseenter", () => {
                    setIsHovering(true);
                    setHoverText("View");
                });
                el.addEventListener("mouseleave", () => {
                    setIsHovering(false);
                    setHoverText("");
                });
            });

            // Explore cards
            document.querySelectorAll("[data-cursor='explore']").forEach((el) => {
                el.addEventListener("mouseenter", () => {
                    setIsHovering(true);
                    setHoverText("Explore");
                });
                el.addEventListener("mouseleave", () => {
                    setIsHovering(false);
                    setHoverText("");
                });
            });

            // Text inputs - show normal cursor
            document.querySelectorAll("input, textarea, [contenteditable]").forEach((el) => {
                el.addEventListener("mouseenter", () => setIsTextInput(true));
                el.addEventListener("mouseleave", () => setIsTextInput(false));
            });
        };

        // Start animation loop
        animationRef.current = requestAnimationFrame(updateCursor);

        // Event listeners
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseover", handleElementHover);
        document.documentElement.addEventListener("mouseenter", handleMouseEnter);
        document.documentElement.addEventListener("mouseleave", handleMouseLeave);

        // Setup hover listeners after a short delay
        const hoverTimer = setTimeout(setupHoverListeners, 500);

        // Cleanup
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseover", handleElementHover);
            document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
            document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
            clearTimeout(hoverTimer);
        };
    }, [updateCursor, isVisible]);

    // Don't render anything on touch devices
    if (typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
        return null;
    }

    // Hide custom cursor when over text inputs
    const shouldHide = !isVisible || isTextInput;

    return (
        <>
            {/* Dot cursor */}
            <div
                ref={cursorRef}
                className={`fixed w-2 h-2 bg-amber-500 rounded-full pointer-events-none transition-opacity duration-150 ${shouldHide ? "opacity-0" : "opacity-100"
                    } ${isHovering ? "scale-0" : "scale-100"}`}
                style={{ zIndex: 99999 }}
            />

            {/* Ring cursor */}
            <div
                ref={ringRef}
                className={`fixed w-10 h-10 rounded-full border-2 pointer-events-none flex items-center justify-center transition-all duration-150 ${shouldHide ? "opacity-0" : "opacity-100"
                    } ${isHovering ? "scale-150 bg-amber-500/10 border-amber-500" : "scale-100 border-amber-500/50"}`}
                style={{ zIndex: 99999 }}
            >
                {hoverText && !shouldHide && (
                    <span className="text-amber-500 text-[10px] font-medium uppercase tracking-wider">
                        {hoverText}
                    </span>
                )}
            </div>

            {/* Global style to hide default cursor except on inputs */}
            <style jsx global>{`
                body:not(:has(input:focus)):not(:has(textarea:focus)) {
                    cursor: none !important;
                }
                body:not(:has(input:focus)):not(:has(textarea:focus)) a,
                body:not(:has(input:focus)):not(:has(textarea:focus)) button,
                body:not(:has(input:focus)):not(:has(textarea:focus)) [role="button"] {
                    cursor: none !important;
                }
                input, textarea, [contenteditable="true"] {
                    cursor: text !important;
                }
                a, button {
                    cursor: none !important;
                }
            `}</style>
        </>
    );
}

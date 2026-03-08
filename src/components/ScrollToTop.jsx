import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        // Simply scroll to top — GSAP cleanup is handled by each component's own ctx.revert()
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function Marquee() {
    return (
        <div className="marquee mt-16 sm:my-8" aria-label="Radiate the cascade">
            <div className="marquee__track" aria-hidden="true">
                {[0, 1].map((group) => (
                    <div className="marquee__group" key={group}>
                        {[0, 1, 2, 3].map((item) => (
                            <span className="marquee__text" key={item}>
                                Radiate the cascade <span className="marquee__dot">✦</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
            <style>{`
                .marquee {
                    width: 100%;
                    overflow: hidden;
                    padding: clamp(1rem, 3vw, 2.5rem) 0;
                    color: #fff;
                    -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
                    mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
                }
                .marquee__track {
                    display: flex;
                    width: max-content;
                    animation: marquee-scroll 28s linear infinite;
                }
                .marquee__group {
                    display: flex;
                    flex-shrink: 0;
                    align-items: center;
                }
                .marquee__text {
                    display: inline-flex;
                    align-items: center;
                    gap: clamp(1.25rem, 4vw, 3.5rem);
                    padding-right: clamp(1.25rem, 4vw, 3.5rem);
                    white-space: nowrap;
                    font-size: clamp(2rem, 7vw, 6rem);
                    font-weight: 700;
                    letter-spacing: -0.045em;
                    line-height: 1;
                }
                .marquee__dot {
                    color: #fff;
                    font-size: 0.55em;
                }
                @keyframes marquee-scroll {
                    to { transform: translateX(-50%); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .marquee__track { animation-duration: 80s; }
                }
            `}</style>
        </div>
    )
}
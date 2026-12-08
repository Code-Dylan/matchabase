'use client';

export function RootedBotanical({ children, variant, className = '' }: { children: React.ReactNode, variant: 'search' | 'card', className?: string }) {
  // A single elegant matcha leaf — no stems, no branches.
  const Leaf = ({ style }: { style: React.CSSProperties }) => (
    <svg className="botanical-leaf" style={style} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 50 C10 35 10 15 25 0 C40 15 40 35 25 50Z" fill="#819777" stroke="#71866a" strokeWidth="1"/>
      <path d="M25 50 L25 0" stroke="#e4eadb" strokeWidth="1" opacity="0.6"/>
    </svg>
  );

  const SearchLeaves = () => (
    <div className="botanical-leaf-layer">
      <Leaf style={{ top: '10%', left: '5%', '--leaf-rotate': '-15deg' } as React.CSSProperties} />
      <Leaf style={{ top: '70%', left: '15%', '--leaf-rotate': '25deg', animationDelay: '-2s' } as React.CSSProperties} />
      <Leaf style={{ top: '20%', right: '10%', '--leaf-rotate': '45deg', animationDelay: '-4s' } as React.CSSProperties} />
      <Leaf style={{ bottom: '15%', right: '25%', '--leaf-rotate': '-30deg', animationDelay: '-6s' } as React.CSSProperties} />
      <Leaf style={{ top: '40%', left: '80%', '--leaf-rotate': '10deg', animationDelay: '-1s' } as React.CSSProperties} />
      <Leaf style={{ bottom: '5%', left: '45%', '--leaf-rotate': '60deg', animationDelay: '-3s' } as React.CSSProperties} />
    </div>
  );

  const CardLeaves = () => (
    <div className="botanical-leaf-layer">
      <Leaf style={{ top: '15%', left: '10%', '--leaf-rotate': '-20deg' } as React.CSSProperties} />
      <Leaf style={{ bottom: '20%', right: '10%', '--leaf-rotate': '30deg', animationDelay: '-3s' } as React.CSSProperties} />
      <Leaf style={{ top: '50%', right: '15%', '--leaf-rotate': '50deg', animationDelay: '-5s' } as React.CSSProperties} />
      <Leaf style={{ bottom: '10%', left: '30%', '--leaf-rotate': '-45deg', animationDelay: '-1s' } as React.CSSProperties} />
    </div>
  );

  return (
    <div className={`botanical-stage ${variant === 'search' ? 'search-botanical' : 'card-botanical'} ${className}`}>
      {variant === 'search' ? <SearchLeaves /> : <CardLeaves />}
      <div className="relative z-20 w-full h-full">
        {children}
      </div>
    </div>
  );
}

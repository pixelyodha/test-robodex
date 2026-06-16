import React, { useState } from 'react';
import Lightfall from './Lightfall';
import LiquidEther from './LiquidEther';
import PixelBlast from './PixelBlast';
import Particles from './Particles';
import GridScan from './GridScan';
import FuzzyText from './FuzzyText';
import ProfileCard from './ProfileCard';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState('home');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleComponentChange = (componentName) => {
    setActiveComponent(componentName);
    setIsSidebarOpen(false); // Close sidebar automatically
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'shootion starts', label: 'SHOOTION STARTS' },
    { id: 'wine', label: 'WINE' },
    { id: 'pixy', label: 'PIXY' },
    { id: 'space', label: 'SPACE' },
    { id: 'black-hole', label: 'BLACK HOLE' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="logo"></div>
        <button
          className={`hamburger ${isSidebarOpen ? 'open' : ''}`}
          onClick={toggleSidebar}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <ul>
          {navItems.map((item, index) => (
            <li key={item.id} className={activeComponent === item.id ? 'active' : ''}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleComponentChange(item.id);
                }}
              >
                <span className="nav-num">0{index + 1}</span>
                <span className="nav-label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          DELHI PUBLIC SCHOOL — ROBOTICS CLUB
        </div>
      </div>

      <main className="main-content" style={{ width: '100%', height: '100vh', padding: 0 }}>
        {activeComponent === 'home' && (
          <div className="title-container">
            <div className="glow"></div>
            <h1 className="title" style={{ pointerEvents: 'auto' }}>
              <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                ROBODEX
              </FuzzyText>
            </h1>
          </div>
        )}

        {activeComponent === 'shootion starts' && (
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              <Lightfall
                colors={['#A6C8FF', '#5227FF', '#FF9FFC']}
                backgroundColor="#0A29FF"
                speed={0.5}
                streakCount={2}
                streakWidth={1}
                streakLength={1}
                glow={1}
                density={0.6}
                twinkle={1}
                zoom={3}
                backgroundGlow={0.5}
                opacity={1}
                mouseInteraction
                mouseStrength={0.5}
                mouseRadius={1}
                color1="#A6C8FF"
                color2="#5227FF"
                color3="#FF9FFC"
              />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
          </div>
        )}

        {activeComponent === 'wine' && (
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              <LiquidEther
                colors={['#5227FF', '#FF9FFC', '#B497CF']}
                mouseForce={20}
                cursorSize={100}
                isViscous
                viscous={30}
                iterationsViscous={32}
                iterationsPoisson={32}
                resolution={0.5}
                isBounce={false}
                autoDemo
                autoSpeed={0.5}
                autoIntensity={2.2}
                takeoverDuration={0.25}
                autoResumeDelay={3000}
                autoRampDuration={0.6}
                color0="#5227FF"
                color1="#FF9FFC"
                color2="#B497CF"
              />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
          </div>
        )}

        {activeComponent === 'pixy' && (
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              <PixelBlast
                variant="square"
                pixelSize={4}
                color="#B497CF"
                patternScale={2}
                patternDensity={1}
                pixelSizeJitter={0}
                enableRipples
                rippleSpeed={0.4}
                rippleThickness={0.12}
                rippleIntensityScale={1.5}
                liquid={false}
                liquidStrength={0.12}
                liquidRadius={1.2}
                liquidWobbleSpeed={5}
                speed={0.5}
                edgeFade={0.25}
                transparent
              />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
          </div>
        )}

        {activeComponent === 'space' && (
          <div style={{ width: '100%', height: '100%', position: 'relative', backgroundColor: 'black' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              <Particles
                particleColors={["#ffffff"]}
                particleCount={200}
                particleSpread={10}
                speed={0.1}
                particleBaseSize={100}
                moveParticlesOnHover={true}
                alphaParticles={false}
                disableRotation={false}
              />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
          </div>
        )}

        {activeComponent === 'black-hole' && (
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              <GridScan
                sensitivity={0.55}
                lineThickness={1}
                linesColor="#2F293A"
                gridScale={0.1}
                scanColor="#FF9FFC"
                scanOpacity={0.4}
                enablePost
                bloomIntensity={0.6}
                chromaticAberration={0.002}
                noiseIntensity={0.01}
              />
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 1 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
          </div>
        )}

        {activeComponent === 'arnav' && (
          <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 0 }}>
              <h1 className="title" style={{ animation: 'none', pointerEvents: 'auto' }}>
                <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>
                  ROBODEX
                </FuzzyText>
              </h1>
            </div>
            <div style={{ zIndex: 1, position: 'relative' }}>
              <ProfileCard
                name="Javi A. Torres"
                title="Software Engineer"
                handle="javicodes"
                status="Online"
                contactText="Contact Me"
                avatarUrl="/arnav.png"
                showUserInfo={false}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => console.log('Contact clicked')}
                behindGlowColor="rgba(125, 190, 255, 0.67)"
                iconUrl="/assets/demo/iconpattern.png"
                behindGlowEnabled
                innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
              />
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default App;

import React from 'react';
import Typography from '@mui/material/Typography';
import Colors from '../../../styles/Colors';
import TextLink from '../../../comps/TextLink';
import ExploreIcon from '@mui/icons-material/Explore';
import FlightIcon from '@mui/icons-material/Flight';
import SecurityIcon from '@mui/icons-material/Security';
import CodeIcon from '@mui/icons-material/Code';
import CloudSyncIcon from '@mui/icons-material/CloudSync';

// Everything on this page is limited to what Delian publishes on https://www.delian.ai

// Live view of the animated Osiris hero from Delian's homepage. Their site is framed
// as-is (nothing is copied or rehosted here) and cropped to just the animation.
const OSIRIS_VIEW_URL = 'https://www.delian.ai';
const HEADER_CROP = 70; // px of their site header hidden above the frame
const FOOTER_CROP = 320; // px of their hero title/button hidden below the frame

const OsirisView = (): JSX.Element => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '56.25%',
        borderRadius: 6,
        overflow: 'hidden',
        backgroundColor: Colors.black,
        border: `1px solid ${Colors.dndRed}40`,
      }}
    >
      <iframe
        src={OSIRIS_VIEW_URL}
        title='Osiris navigation view from delian.ai'
        loading='lazy'
        scrolling='no'
        tabIndex={-1}
        style={{
          position: 'absolute',
          left: 0,
          top: -HEADER_CROP,
          width: '100%',
          height: `calc(100% + ${HEADER_CROP + FOOTER_CROP}px)`,
          border: 'none',
          pointerEvents: 'none',
        }}
      />
    </div>
    <Typography variant='caption' style={{ opacity: 0.4, textAlign: 'right' }}>
      Live from delian.ai
    </Typography>
  </div>
);

const Stat = ({ label, value, color }: { label: string; value: string; color: string }): JSX.Element => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
    <Typography variant='caption' style={{ opacity: 0.4, letterSpacing: 1 }}>
      {label.toUpperCase()}
    </Typography>
    <Typography variant='body2' style={{ color, fontWeight: 'bold' }}>
      {value}
    </Typography>
  </div>
);

const StatDivider = (): JSX.Element => (
  <div style={{ width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'center' }} />
);

const Chip = ({ label, icon, color }: { label: string; icon: React.ReactNode; color: string }): JSX.Element => {
  const [hovered, setHovered] = React.useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 14px',
        border: `1px solid ${color}`,
        borderRadius: 20,
        backgroundColor: hovered ? `${color}20` : 'transparent',
        boxShadow: hovered ? `0 0 10px ${color}30` : 'none',
        transform: hovered ? 'translateY(-2px)' : 'none',
        transition: 'background-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease',
        cursor: 'default',
      }}
    >
      <span style={{ color, display: 'flex', fontSize: 15, opacity: hovered ? 1 : 0.6, transition: 'opacity 0.15s' }}>
        {icon}
      </span>
      <Typography variant='body2' style={{ color: hovered ? color : 'inherit', transition: 'color 0.15s ease', whiteSpace: 'nowrap' }}>
        {label}
      </Typography>
    </div>
  );
};

const HighlightRow = ({
  label,
  color,
  icon,
  children,
}: {
  label: string;
  color: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}): JSX.Element => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      padding: '14px 18px',
      borderLeft: `3px solid ${color}`,
      backgroundColor: 'rgba(255,255,255,0.02)',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ color, display: 'flex', opacity: 0.8 }}>{icon}</span>
      <Typography variant='subtitle2' style={{ color, fontWeight: 'bold' }}>
        {label}
      </Typography>
    </div>
    <Typography variant='body2' style={{ opacity: 0.65, lineHeight: 1.7 }}>
      {children}
    </Typography>
  </div>
);

const content = {
  description: '',
  html: (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3vh', width: '100%' }}>

      <div style={{ display: 'flex', flexDirection: 'row', gap: '2vw', flexWrap: 'wrap', alignItems: 'center' }}>
        <Stat label='Period' value='2024–2026' color={Colors.idleYellow} />
        <StatDivider />
        <Stat label='Domain' value='Defence Technology' color={Colors.idleYellow} />
        <StatDivider />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Typography variant='caption' style={{ opacity: 0.4, letterSpacing: 1 }}>ROLE</Typography>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Chip label='Full-Stack' icon={<CodeIcon fontSize='inherit' />} color={Colors.hyperlinkBlue} />
            <Chip label='Cybersecurity' icon={<SecurityIcon fontSize='inherit' />} color={Colors.hyperlinkBlue} />
            <Chip label='DevOps' icon={<CloudSyncIcon fontSize='inherit' />} color={Colors.hyperlinkBlue} />
          </div>
        </div>
      </div>

      <Typography style={{ opacity: 0.75, lineHeight: 1.7 }}>
        Delian Alliance Industries is a European defence technology company building autonomous
        systems that can navigate without satellite positioning (GNSS-denied navigation), serving NATO,
        EU, UK and Ukrainian customers across defence, border and civil protection.
      </Typography>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
        <HighlightRow label='The Mission' color={Colors.idleYellow} icon={<ExploreIcon fontSize='small' />}>
          For decades satellite navigation was treated as free and always available. The war in
          Ukraine showed that jamming and spoofing can take it away. Delian&apos;s goal is to make
          GNSS-denied navigation proven at scale and affordable, measured by real operational use
          rather than test ranges and announcements.
        </HighlightRow>
        <HighlightRow label='Osiris' color={Colors.dndRed} icon={<FlightIcon fontSize='small' />}>
          Delian&apos;s flagship product: GNSS-denied navigation for UAVs. It is built in Europe,
          proven in Ukraine with thousands of kilometres flown under active jamming and spoofing,
          and designed to be cheap enough to be used at scale.
        </HighlightRow>
        <OsirisView />
        <HighlightRow label='My Role' color={Colors.hyperlinkBlue} icon={<CodeIcon fontSize='small' />}>
          I worked across full-stack development, cybersecurity and DevOps, helping build and keep
          secure the software and infrastructure behind the team&apos;s work.
        </HighlightRow>
      </div>

      <Typography variant='body2' style={{ opacity: 0.6 }}>
        Learn more at{' '}
        <TextLink url='https://www.delian.ai' color={Colors.idleYellow}>
          delian.ai
        </TextLink>
      </Typography>

    </div>
  ),
};

export default { ...content };

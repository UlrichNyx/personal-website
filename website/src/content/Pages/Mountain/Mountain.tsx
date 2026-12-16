import React from 'react';
import Typography from '@mui/material/Typography';
import Colors from '../../../styles/Colors';
import ImageSlider from '../../../comps/ImageSlider';
import PsychologyIcon from '@mui/icons-material/Psychology';
import NightlightIcon from '@mui/icons-material/Nightlight';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import SS1 from '../../../assets/mountain/01_road.jpg';
import SS2 from '../../../assets/mountain/02_wilf.jpg';
import SS3 from '../../../assets/mountain/03_sign.jpg';
import SS4 from '../../../assets/mountain/04_bowl.jpg';
import SS5 from '../../../assets/mountain/05_growl.jpg';
import SS6 from '../../../assets/mountain/06_wilf_walk.jpg';
import SS7 from '../../../assets/mountain/07_cottage.jpg';
import SS8 from '../../../assets/mountain/08_reveal.jpg';
import Poster from '../../../assets/mountain/poster.jpg';

const accent = Colors.dndRed;
const steam = 'https://store.steampowered.com/app/2929720';

const screenshots = [
  { img: SS1, title: 'The flock', subtitle: 'Five days over the mountain pass, with your sheep and your dog.' },
  { img: SS2, title: 'Wilf', subtitle: 'A soft-spoken stranger who is going home.' },
  { img: SS3, title: 'The road', subtitle: 'Carry your dead home.' },
  { img: SS4, title: 'Camp', subtitle: 'In the evenings, Wilf asks you questions by the fire.' },
  { img: SS5, title: 'Your dog', subtitle: 'Your dog doesn\u2019t like him.' },
  { img: SS6, title: 'Wilf', subtitle: 'He carries a heavy sack, and he won’t let you help.' },
  { img: SS7, title: 'The cottage', subtitle: 'Work out for yourself what happened here.' },
  { img: SS8, title: 'Count your sheep', subtitle: 'The count keeps coming out right.' },
];

const Stat = ({ label, value, color, url }: { label: string; value: string; color: string; url?: string }): JSX.Element => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
    <Typography variant='caption' style={{ opacity: 0.4, letterSpacing: 1 }}>
      {label.toUpperCase()}
    </Typography>
    <Typography
      variant='body2'
      style={{ color, fontWeight: 'bold', cursor: url !== undefined ? 'pointer' : 'default', textDecoration: url !== undefined ? 'underline' : 'none' }}
      onClick={url !== undefined ? () => window.open(url, '_blank') : undefined}
    >
      {value}
    </Typography>
  </div>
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

const HighlightRow = ({ label, color, body, icon }: { label: string; color: string; body: string; icon: React.ReactNode }): JSX.Element => (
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
      {body}
    </Typography>
  </div>
);

const Quote = ({ children, faint }: { children: React.ReactNode; faint?: boolean }): JSX.Element => (
  <Typography style={{ lineHeight: 1.8, fontStyle: 'italic', opacity: faint === true ? 0.65 : 0.9 }}>{children}</Typography>
);

const content = {
  description: '',
  sidebar: (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Stat label='Period' value='2026' color={Colors.idleYellow} />
      <Stat label='Studio' value='Nyx Interactive' color={Colors.idleYellow} />
      <Stat label='Engine' value='Unity 6 (URP)' color={Colors.hyperlinkBlue} />
      <Stat label='Genre' value='Psychological Horror' color={accent} />
      <Stat label='Length' value='About an hour, two endings' color={Colors.onlineGreen} />
      <Stat label='Play' value='Coming soon to Steam' color={Colors.boostPink} url={steam} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Typography variant='caption' style={{ opacity: 0.4, letterSpacing: 1 }}>TAGS</Typography>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
          <Chip label='Horror' icon={<NightlightIcon fontSize='inherit' />} color={accent} />
          <Chip label='Psychological' icon={<PsychologyIcon fontSize='inherit' />} color={accent} />
          <Chip label='Choices Matter' icon={<CallSplitIcon fontSize='inherit' />} color={accent} />
          <Chip label='PS1 Style' icon={<ViewInArIcon fontSize='inherit' />} color={accent} />
        </div>
      </div>
    </div>
  ),
  html: (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3vh', width: '100%' }}>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: '16px 20px',
        borderLeft: `3px solid ${accent}`,
        backgroundColor: 'rgba(255,255,255,0.02)',
      }}>
        <Quote>Count your sheep.</Quote>
        <Quote>
          You&apos;re a shepherd taking your flock over the mountain. On the first morning, a soft-spoken man called Wilf
          asks to walk with you. He&apos;s going home. He&apos;s carrying a heavy sack, and he won&apos;t let you help.
        </Quote>
        <Quote>Your dog doesn&apos;t like him.</Quote>
        <Quote>
          Each night you make camp, let the sheep into the pen and count them. Each morning there&apos;s something on the
          road that you can&apos;t explain. And the count keeps coming out right.
        </Quote>
      </div>

      <video
        controls
        preload='none'
        poster={Poster}
        style={{ width: '100%', borderRadius: 6, backgroundColor: 'black', aspectRatio: '16 / 9' }}
      >
        <source src={`${process.env.PUBLIC_URL}/videos/mountain_trailer.mp4`} type='video/mp4' />
      </video>

      <Typography style={{ opacity: 0.75, lineHeight: 1.7 }}>
        The Mountain of No Return is a short, slow first-person horror story in the style of late-90s console games, and
        the first commercial release from <strong style={{ color: Colors.idleYellow }}>Nyx Interactive</strong>. You have
        your dog to help with the herding, a lantern and a shotgun, but you can only hold one thing at a time. In the
        evenings Wilf asks you questions by the fire; you can tell him the truth or lie, and he remembers what you said.
      </Typography>

      <ImageSlider images={screenshots} color={accent} height={360} />

      <Typography variant='h6' style={{ color: accent }}>How it was made</Typography>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <HighlightRow
          label='The PS1 look'
          color={accent}
          icon={<ViewInArIcon fontSize='small' />}
          body='Custom URP shaders render the game at 320x240 with 15-bit colour and dithering, wobbling vertices, affine texture warping and per-vertex light, under heavy fog. Characters are 300-800 triangles, animated at 15 frames a second.'
        />
        <HighlightRow
          label='Made with Claude Code'
          color={accent}
          icon={<SmartToyIcon fontSize='small' />}
          body='I designed and directed the game, and built it together with Claude Code. Every model was generated from Blender Python scripts, the textures and pixel font were drawn in code, and the scenes are built by editor scripts. Headless tests played through each chapter and photographed it, so every change could be checked.'
        />
        <HighlightRow
          label='Voice, sound and music'
          color={accent}
          icon={<GraphicEqIcon fontSize='small' />}
          body='Wilf is fully voiced, and the sound effects and score were generated with ElevenLabs, as disclosed on the Steam page. The scene the whole game is built around is thirteen bells stopping at once.'
        />
        <HighlightRow
          label='Dialogue that remembers'
          color={accent}
          icon={<RecordVoiceOverIcon fontSize='small' />}
          body='Conversations live in data, with conditions and remembered choices, so the story could be rewritten after every playtest without touching code. Three rounds of playtest feedback shaped the final game.'
        />
        <HighlightRow
          label='The Nyx Game Kit'
          color={accent}
          icon={<Inventory2Icon fontSize='small' />}
          body='Everything reusable became a shared Unity package and toolset: the look, the player, items, dialogue, cutscenes, menus, saving, Steam achievements and the asset pipelines. The next Nyx game starts from it.'
        />
      </div>

    </div>
  ),
};

export default { ...content };

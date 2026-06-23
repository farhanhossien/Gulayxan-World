import { Howl } from 'howler';

class AudioManager {
  private sounds: Record<string, Howl> = {};
  private currentSoundKey: string | null = null;
  private isMuted: boolean = true;
  private listeners: Set<(muted: boolean) => void> = new Set();
  private initialized: boolean = false;

  init() {
    if (this.initialized || typeof window === 'undefined') return;

    // Use stable public audio files
    this.sounds = {
      global: new Howl({
        src: ['https://www.soundjay.com/misc/sounds/ambient-hum-1.mp3'],
        loop: true,
        volume: 0.15,
        html5: true
      }),
      map: new Howl({
        src: ['https://www.soundjay.com/nature/sounds/wind-blow-01.mp3'],
        loop: true,
        volume: 0.2,
        html5: true
      }),
      interlaken: new Howl({
        src: ['https://www.soundjay.com/nature/sounds/birds-chirping-01.mp3'],
        loop: true,
        volume: 0.25,
        html5: true
      }),
      library: new Howl({
        src: ['https://www.soundjay.com/nature/sounds/fire-1.mp3'],
        loop: true,
        volume: 0.3,
        html5: true
      }),
      outro: new Howl({
        src: ['https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'],
        loop: true,
        volume: 0.35,
        html5: true
      })
    };

    // Load sound state from localStorage
    const savedMute = localStorage.getItem('gulayxan-muted');
    this.isMuted = savedMute !== 'false'; // default is muted

    // Apply initial mute state
    Object.values(this.sounds).forEach((sound) => {
      sound.mute(this.isMuted);
    });

    this.initialized = true;
  }

  playTrack(key: string) {
    if (!this.initialized) this.init();
    const sound = this.sounds[key];
    if (!sound) return;

    if (this.currentSoundKey === key) {
      if (!sound.playing()) {
        sound.play();
      }
      return;
    }

    const prevSoundKey = this.currentSoundKey;
    this.currentSoundKey = key;

    // Play new track
    sound.play();
    if (!this.isMuted) {
      sound.fade(0, sound.volume(), 1500);
    }

    // Fade out previous track
    if (prevSoundKey && this.sounds[prevSoundKey]) {
      const prevSound = this.sounds[prevSoundKey];
      if (prevSound.playing()) {
        prevSound.fade(prevSound.volume(), 0, 1500);
        setTimeout(() => {
          if (this.currentSoundKey !== prevSoundKey) {
            prevSound.pause();
          }
        }, 1500);
      }
    }
  }

  // Play letter opening chime or click effects
  playEffect(effectUrl: string) {
    if (this.isMuted || typeof window === 'undefined') return;
    const chime = new Howl({
      src: [effectUrl],
      volume: 0.4
    });
    chime.play();
  }

  toggleMute() {
    if (!this.initialized) this.init();
    this.isMuted = !this.isMuted;
    localStorage.setItem('gulayxan-muted', String(this.isMuted));

    Object.values(this.sounds).forEach((sound) => {
      sound.mute(this.isMuted);
      if (!this.isMuted && !sound.playing() && sound === this.sounds[this.currentSoundKey || '']) {
        sound.play();
      }
    });

    this.listeners.forEach((cb) => cb(this.isMuted));
  }

  getMuted() {
    return this.isMuted;
  }

  subscribe(callback: (muted: boolean) => void) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  // Map active page section to audio layers
  handleSectionChange(sectionIndex: number) {
    if (!this.initialized) this.init();
    
    // Mapping:
    // Sections 0, 1, 2 -> global space hum
    // Section 3 (Map) -> map wind
    // Section 4 (Interlaken) -> interlaken birds
    // Section 5 (Library) -> library fireplace
    // Sections 6, 7, 8 -> global space hum
    // Section 9 (Outro) -> outro piano
    if (sectionIndex <= 2) {
      this.playTrack('global');
    } else if (sectionIndex === 3) {
      this.playTrack('map');
    } else if (sectionIndex === 4) {
      this.playTrack('interlaken');
    } else if (sectionIndex === 5) {
      this.playTrack('library');
    } else if (sectionIndex >= 6 && sectionIndex <= 8) {
      this.playTrack('global');
    } else if (sectionIndex === 9) {
      this.playTrack('outro');
    }
  }
}

export const audioManager = new AudioManager();
export default audioManager;

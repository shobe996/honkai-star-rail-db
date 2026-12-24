import { LightCone } from '../models/light-cone.model';
import { lightConeRarities } from './light-cone-rarities';
import { paths } from './paths';

export const lightCones = {
  Arrows: {
    id: 30,
    name: 'Arrows',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/ad/Light_Cone_Arrows_Icon.png/revision/latest',
    effect:
      'Crisis<p>At the start of the battle, the wearer\'s CRIT Rate increases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span> for 3 turn(s).</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 14, base_def: 12 },
      level80: { base_hp: 846, base_atk: 317, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/ca/Light_Cone_Arrows_Artwork.png/revision/latest',
  },
  Cornucopia: {
    id: 31,
    name: 'Cornucopia',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e3/Light_Cone_Cornucopia_Icon.png/revision/latest',
    effect:
      'Prosperity<p>When the wearer uses their Skill or Ultimate, their Outgoing Healing increases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    path: paths.Abundance,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 12, base_def: 12 },
      level80: { base_hp: 952, base_atk: 264, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d2/Light_Cone_Cornucopia_Artwork.png/revision/latest',
  },
  Collapsing_Sky: {
    id: 32,
    name: 'Collapsing Sky',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a1/Light_Cone_Collapsing_Sky_Icon.png/revision/latest',
    effect:
      'Havoc<p>The wearer\'s Basic ATK and Skill deal <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> more DMG.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 16, base_def: 9 },
      level80: { base_hp: 846, base_atk: 370, base_def: 198 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3f/Light_Cone_Collapsing_Sky_Artwork.png/revision/latest',
  },
  Amber: {
    id: 33,
    name: 'Amber',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e1/Light_Cone_Amber_Icon.png/revision/latest',
    effect:
      'Stasis<p>Increases the wearer\'s DEF by <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>. If the wearer\'s current HP is lower than 50%, increases their DEF by a further <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>.</p>',
    path: paths.Preservation,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 12, base_def: 15 },
      level80: { base_hp: 846, base_atk: 264, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/19/Light_Cone_Amber_Artwork.png/revision/latest',
  },
  Void: {
    id: 34,
    name: 'Void',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/06/Light_Cone_Void_Icon.png/revision/latest',
    effect:
      'Fallen<p>At the start of the battle, increases the wearer\'s Effect Hit Rate by <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> for 3 turn(s).</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 14, base_def: 12 },
      level80: { base_hp: 846, base_atk: 317, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/94/Light_Cone_Void_Artwork.png/revision/latest',
  },
  Chorus: {
    id: 35,
    name: 'Chorus',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8a/Light_Cone_Chorus_Icon.png/revision/latest',
    effect:
      'Concerted<p>After entering battle, increases the ATK of all allies by <span style="color: rgb(255, 200, 112)">8%/9%/10%/11%/12%</span>. Effects of the same type cannot stack.</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 14, base_def: 12 },
      level80: { base_hp: 846, base_atk: 317, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e9/Light_Cone_Chorus_Artwork.png/revision/latest',
  },
  Data_Bank: {
    id: 36,
    name: 'Data Bank',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/55/Light_Cone_Data_Bank_Icon.png/revision/latest',
    effect:
      'Learned<p>Increases the wearer\'s Ultimate DMG by <span style="color: rgb(255, 200, 112)">28%/35%/42%/49%/56%</span>.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 33, base_atk: 16, base_def: 12 },
      level80: { base_hp: 740, base_atk: 370, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c4/Light_Cone_Data_Bank_Artwork.png/revision/latest',
  },
  Darting_Arrow: {
    id: 37,
    name: 'Darting Arrow',
    rarity: lightConeRarities.Three_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/11/Light_Cone_Darting_Arrow_Icon.png/revision/latest',
    effect:
      'War Cry<p>When the wearer defeats an enemy, increases ATK by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span> for 3 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 16,
        base_def: 12,
      },
      level80: {
        base_hp: 740,
        base_atk: 370,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/ca/Light_Cone_Darting_Arrow_Artwork.png/revision/latest',
  },
  Fine_Fruit: {
    id: 38,
    name: 'Fine Fruit',
    rarity: lightConeRarities.Three_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d6/Light_Cone_Fine_Fruit_Icon.png/revision/latest',
    effect:
      'Savor<p>At the start of the battle, immediately regenerates <span style="color: rgb(255, 200, 112)">6/8/9/11/12</span> Energy for all allies.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 14,
        base_def: 9,
      },
      level80: {
        base_hp: 952,
        base_atk: 317,
        base_def: 198,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/81/Light_Cone_Fine_Fruit_Artwork.png/revision/latest',
  },
  Shattered_Home: {
    id: 39,
    name: 'Shattered Home',
    rarity: lightConeRarities.Three_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ea/Light_Cone_Shattered_Home_Icon.png/revision/latest',
    effect:
      'Eradication<p>Deals <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> increased DMG to any enemies whose HP is above 50%. </p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 16,
        base_def: 9,
      },
      level80: {
        base_hp: 846,
        base_atk: 370,
        base_def: 198,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fd/Light_Cone_Shattered_Home_Artwork.png/revision/latest',
  },
  Defense: {
    id: 40,
    name: 'Defense',
    rarity: lightConeRarities.Three_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ea/Light_Cone_Defense_Icon.png/revision/latest',
    effect:
      'Revitalization<p>When the wearer unleashes their Ultimate, they restore HP by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span> of their Max HP.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 12,
        base_def: 12,
      },
      level80: {
        base_hp: 952,
        base_atk: 264,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8f/Light_Cone_Defense_Artwork.png/revision/latest',
  },
  Loop: {
    id: 41,
    name: 'Loop',
    rarity: lightConeRarities.Three_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/67/Light_Cone_Loop_Icon.png/revision/latest',
    effect:
      'Pursuit<p>Increases DMG dealt from its wearer to Slowed enemies by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 14,
        base_def: 12,
      },
      level80: {
        base_hp: 846,
        base_atk: 317,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/06/Light_Cone_Loop_Artwork.png/revision/latest',
  },
  Meshing_Cogs: {
    id: 42,
    name: 'Meshing Cogs',
    rarity: lightConeRarities.Three_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cd/Light_Cone_Meshing_Cogs_Icon.png/revision/latest',
    effect:
      'Fleet Triumph<p>After the wearer attacks or is hit, additionally regenerates <span style="color: rgb(255, 200, 112)">4/5/6/7/8</span> Energy. This effect can only be triggered 1 time per turn.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 14,
        base_def: 12,
      },
      level80: {
        base_hp: 846,
        base_atk: 317,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0c/Light_Cone_Meshing_Cogs_Artwork.png/revision/latest',
  },
  Passkey: {
    id: 43,
    name: 'Passkey',
    rarity: lightConeRarities.Three_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a7/Light_Cone_Passkey_Icon.png/revision/latest',
    effect:
      'Epiphany<p>After the wearer uses their Skill, additionally regenerates <span style="color: rgb(255, 200, 112)">8/9/10/11/12</span> Energy. This effect can only be triggered 1 time per turn.</p>',
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 16,
        base_def: 12,
      },
      level80: {
        base_hp: 740,
        base_atk: 370,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a4/Light_Cone_Passkey_Artwork.png/revision/latest',
  },
  Post_Op_Conversation: {
    id: 44,
    name: 'Post-Op Conversation',
    rarity: lightConeRarities.Four_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a2/Light_Cone_Post-Op_Conversation_Icon.png/revision/latest',
    effect:
      'Mutual Healing<p>Increases the wearer\'s Energy Regeneration Rate by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span> and increases Outgoing Healing when they use their Ultimate by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 19,
        base_def: 15,
      },
      level80: {
        base_hp: 1058,
        base_atk: 423,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2f/Light_Cone_Post-Op_Conversation_Artwork.png/revision/latest',
  },
  Good_Night_and_Sleep_Well: {
    id: 45,
    name: 'Good Night and Sleep Well',
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d6/Light_Cone_Good_Night_and_Sleep_Well_Icon.png/revision/latest',
    effect:
      'Toiler<p>For every debuff the target enemy has, the DMG dealt by the wearer increases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>, stacking up to 3 time(s). This effect also applies to DoT.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/6a/Light_Cone_Good_Night_and_Sleep_Well_Artwork.png/revision/latest',
  },
  Day_One_of_My_New_Life: {
    id: 46,
    name: 'Day One of My New Life',
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/38/Light_Cone_Day_One_of_My_New_Life_Icon.png/revision/latest',
    effect:
      'At This Very Moment<p>Increases the wearer\'s DEF by <span style="color: rgb(255, 200, 112)">16%/18%/20%/22%/24%</span>. After entering battle, increases DMG RES of all allies by <span style="color: rgb(255, 200, 112)">8%/9%/10%/11%/12%</span>. Effects of the same type cannot stack.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 16,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 370,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/25/Light_Cone_Day_One_of_My_New_Life_Artwork.png/revision/latest',
  },
  Only_Silence_Remains: {
    id: 47,
    name: 'Only Silence Remains',
    rarity: lightConeRarities.Four_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/72/Light_Cone_Only_Silence_Remains_Icon.png/revision/latest',
    effect:
      'Record<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>. If there are 2 or fewer enemies on the field, increases wearer\'s CRIT Rate by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e2/Light_Cone_Only_Silence_Remains_Artwork.png/revision/latest',
  },
  Memories_of_the_Past: {
    id: 48,
    name: 'Memories of the Past',
    rarity: lightConeRarities.Four_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4a/Light_Cone_Memories_of_the_Past_Icon.png/revision/latest',
    effect:
      'Old Photo<p>Increases the wearer\'s Break Effect by <span style="color: rgb(255, 200, 112)">28%/35%/42%/49%/56%</span>. When the wearer attacks, additionally regenerates <span style="color: rgb(255, 200, 112)">4/5/6/7/8</span> Energy. This effect can only be triggered 1 time per turn.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5c/Light_Cone_Memories_of_the_Past_Artwork.png/revision/latest',
  },
  The_Moles_Welcome_You: {
    id: 49,
    name: 'The Moles Welcome You',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d9/Light_Cone_The_Moles_Welcome_You_Icon.png/revision/latest',
    effect:
      'Fantastic Adventure<p>When the wearer uses Basic ATK, Skill, or Ultimate to attack enemies, the wearer gains one stack of Mischievous. Each stack increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 21,
        base_def: 12,
      },
      level80: {
        base_hp: 1058,
        base_atk: 476,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/61/Light_Cone_The_Moles_Welcome_You_Artwork.png/revision/latest',
  },
  The_Birth_of_the_Self: {
    id: 50,
    name: 'The Birth of the Self',
    rarity: lightConeRarities.Four_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/73/Light_Cone_The_Birth_of_the_Self_Icon.png/revision/latest',
    effect:
      'The Maiden in the Painting<p>Increases DMG dealt by the wearer\'s follow-up attacks by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>. If the current HP of the target enemy is below 50% of their Max HP, increases DMG dealt by follow-up attacks by an extra <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/22/Light_Cone_The_Birth_of_the_Self_Artwork.png/revision/latest',
  },
  Shared_Feeling: {
    id: 51,
    name: 'Shared Feeling',
    rarity: lightConeRarities.Four_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fa/Light_Cone_Shared_Feeling_Icon.png/revision/latest',
    effect:
      'Cure and Repair<p>Increases the wearer\'s Outgoing Healing by <span style="color: rgb(255, 200, 112)">10%/12.5%/15%/17.5%/20%</span>. When using Skill, regenerates <span style="color: rgb(255, 200, 112)">2/3/3/4/4</span> Energy for all allies.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8d/Light_Cone_Shared_Feeling_Artwork.png/revision/latest',
  },
  Eyes_of_the_Prey: {
    id: 52,
    name: 'Eyes of the Prey',
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a8/Light_Cone_Eyes_of_the_Prey_Icon.png/revision/latest',
    effect:
      'Self-Confidence<p>Increases Effect Hit Rate of its wearer by <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> and increases DoT by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/48/Light_Cone_Eyes_of_the_Prey_Artwork.png/revision/latest',
  },
  Landaus_Choice: {
    id: 53,
    name: "Landau's Choice",
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3c/Light_Cone_Landau%27s_Choice_Icon.png/revision/latest',
    effect:
      'Time Fleets Away<p>The wearer is more likely to be attacked, but DMG taken is reduced by <span style="color: rgb(255, 200, 112)">16%/18%/20%/22%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/14/Light_Cone_Landau%27s_Choice_Artwork.png/revision/latest',
  },
  Swordplay: {
    id: 54,
    name: 'Swordplay',
    rarity: lightConeRarities.Four_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d6/Light_Cone_Swordplay_Icon.png/revision/latest',
    effect:
      'Answers of Their Own<p>For each time the wearer hits the same target, DMG dealt increases by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span>, stacking up to 5 time(s). The stack effect will be reset when the wearer changes targets.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e2/Light_Cone_Swordplay_Artwork.png/revision/latest',
  },
  Planetary_Rendezvous: {
    id: 55,
    name: 'Planetary Rendezvous',
    rarity: lightConeRarities.Four_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/06/Light_Cone_Planetary_Rendezvous_Icon.png/revision/latest',
    effect:
      'Departure<p>After entering battle, when all allies deal the same DMG Type as the wearer, DMG dealt increases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 19,
        base_def: 15,
      },
      level80: {
        base_hp: 1058,
        base_atk: 423,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/13/Light_Cone_Planetary_Rendezvous_Artwork.png/revision/latest',
  },
  A_Secret_Vow: {
    id: 56,
    name: 'A Secret Vow',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/59/Light_Cone_A_Secret_Vow_Icon.png/revision/latest',
    effect:
      'Spare No Effort<p><span style="color: rgba(255, 255, 255, 0.85)">Increases DMG dealt by the wearer by </span><span style="color: #FFC870">20%/25%/30%/35%/40%</span><span style="color: rgba(255, 255, 255, 0.85)">. The wearer also deals an extra </span><span style="color: #FFC870">20%/25%/30%/35%/40% </span><span style="color: rgba(255, 255, 255, 0.85)">of DMG to enemies whose current HP percentage is equal to or higher than the wearer\'s current HP percentage.</span></p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 21,
        base_def: 12,
      },
      level80: {
        base_hp: 1058,
        base_atk: 476,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/01/Light_Cone_A_Secret_Vow_Artwork.png/revision/latest',
  },
  Make_the_World_Clamor: {
    id: 57,
    name: 'Make the World Clamor',
    rarity: lightConeRarities.Four_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/15/Light_Cone_Make_the_World_Clamor_Icon.png/revision/latest',
    effect:
      'The Power of Sound<p>The wearer regenerates <span style="color: rgb(255, 200, 112)">20/23/26/29/32</span> Energy immediately upon entering battle, and increases Ultimate DMG by <span style="color: rgb(255, 200, 112)">32%/40%/48%/56%/64%</span>.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b4/Light_Cone_Make_the_World_Clamor_Artwork.png/revision/latest',
  },
  Woof_Walk_Time: {
    id: 58,
    name: 'Woof! Walk Time!',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cf/Light_Cone_Woof%21_Walk_Time%21_Icon.png/revision/latest',
    effect:
      'Run!<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">10%/12.5%/15%/17.5%/20%</span>, and increases their DMG to enemies afflicted with Burn or Bleed by <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>. This also applies to DoT.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/eb/Light_Cone_Woof%21_Walk_Time%21_Artwork.png/revision/latest',
  },
  The_Seriousness_of_Breakfast: {
    id: 59,
    name: 'The Seriousness of Breakfast',
    rarity: lightConeRarities.Four_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a7/Light_Cone_The_Seriousness_of_Breakfast_Icon.png/revision/latest',
    effect:
      'Get Ready<p>Increases the wearer\'s DMG by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>. For every enemy defeated by the wearer, the wearer\'s ATK increases by <span style="color: rgb(255, 200, 112)">4%/5%/6%/7%/8%</span>, stacking up to 3 time(s).</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5a/Light_Cone_The_Seriousness_of_Breakfast_Artwork.png/revision/latest',
  },
  Warmth_Shortens_Cold_Nights: {
    id: 60,
    name: 'Warmth Shortens Cold Nights',
    rarity: lightConeRarities.Four_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/ff/Light_Cone_Warmth_Shortens_Cold_Nights_Icon.png/revision/latest',
    effect:
      'Tiny Light<p>Increases the wearer\'s Max HP by <span style="color: rgb(255, 200, 112)">16%/20%/24%%/28%/32%</span>. When using Basic ATK or Skill, restores all allies\' HP by an amount equal to <span style="color: rgb(255, 200, 112)">2%/2.5%/3%/3.5%/4%</span> of their respective Max HP.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 16,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 370,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/27/Light_Cone_Warmth_Shortens_Cold_Nights_Artwork.png/revision/latest',
  },
  We_Will_Meet_Again: {
    id: 61,
    name: 'We Will Meet Again',
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/79/Light_Cone_We_Will_Meet_Again_Icon.png/revision/latest',
    effect:
      'A Discourse in Arms<p>After the wearer uses Basic ATK or Skill, <span style="color: rgb(242, 244, 245)">deals Additional DMG equal to</span> <span style="color: rgb(255, 200, 112)">48%/60%/72%/84%/96%</span> <span style="color: rgb(242, 244, 245)">of the wearer\'s ATK to a random enemy that has been attacked.</span></p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 24,
        base_def: 15,
      },
      level80: {
        base_hp: 846,
        base_atk: 529,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0e/Light_Cone_We_Will_Meet_Again_Artwork.png/revision/latest',
  },
  This_Is_Me: {
    id: 62,
    name: 'This Is Me!',
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/63/Light_Cone_This_Is_Me%21_Icon.png/revision/latest',
    effect:
      'New Chapter<p>Increases the wearer\'s DEF by <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>. Increases the DMG of the wearer when they use their Ultimate by <span style="color: rgb(255, 200, 112)">60%/75%/90%/105%/120%</span> of the wearer\'s DEF. This effect only apply 1 time per enemy target.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 16,
        base_def: 24,
      },
      level80: {
        base_hp: 846,
        base_atk: 370,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/84/Light_Cone_This_Is_Me%21_Artwork.png/revision/latest',
  },
  Return_to_Darkness: {
    id: 63,
    name: 'Return to Darkness',
    rarity: lightConeRarities.Four_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/eb/Light_Cone_Return_to_Darkness_Icon.png/revision/latest',
    effect:
      'Raging Waves<p>Increases the wearer\'s CRIT Rate by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>. After a CRIT Hit, there is a <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span> fixed chance to dispel 1 buff on the target enemy. This effect can only trigger 1 time per attack.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 24,
        base_def: 15,
      },
      level80: {
        base_hp: 846,
        base_atk: 529,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/44/Light_Cone_Return_to_Darkness_Artwork.png/revision/latest',
  },
  Carve_the_Moon_Weave_the_Clouds: {
    id: 64,
    name: 'Carve the Moon, Weave the Clouds',
    rarity: lightConeRarities.Four_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f1/Light_Cone_Carve_the_Moon%2C_Weave_the_Clouds_Icon.png/revision/latest',
    effect:
      'Secret<p>One of the following effects is applied randomly at the start of combat and whenever the wearer\'s turn begins: Increase all allies\' ATK by <span style="color: rgb(255, 200, 112)">10%/12.5%/15%/17.5%/20%</span>, increase all allies\' CRIT DMG by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>, or increase all allies\' Energy Regeneration Rate by <span style="color: rgb(255, 200, 112)">6%/7.5%/9%/10.5%/12%</span>. The applied effect cannot be identical to the last effect applied, and will replace the previous effect. The applied effect will be removed when the wearer has been knocked down. Effects of the similar types cannot be stacked.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/05/Light_Cone_Carve_the_Moon%2C_Weave_the_Clouds_Artwork.png/revision/latest',
  },
  Nowhere_to_Run: {
    id: 65,
    name: 'Nowhere to Run',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f1/Light_Cone_Nowhere_to_Run_Icon.png/revision/latest',
    effect:
      'Crisis<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>. Whenever the wearer defeats an enemy, they restore HP equal to <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span> of their ATK.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 24,
        base_def: 12,
      },
      level80: {
        base_hp: 952,
        base_atk: 529,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9a/Light_Cone_Nowhere_to_Run_Artwork.png/revision/latest',
  },
  Today_Is_Another_Peaceful_Day: {
    id: 66,
    name: 'Today Is Another Peaceful Day',
    rarity: lightConeRarities.Four_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/22/Light_Cone_Today_Is_Another_Peaceful_Day_Icon.png/revision/latest',
    effect:
      'A Storm Is Coming<p>After entering battle, increases the wearer\'s DMG based on their Max Energy. DMG increases by <span style="color: rgb(255, 200, 112)">0.2%/0.25%/0.3%/0.35%/0.4%</span> per point of Energy, up to 160 Energy.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 24,
        base_def: 15,
      },
      level80: {
        base_hp: 846,
        base_atk: 529,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e7/Light_Cone_Today_Is_Another_Peaceful_Day_Artwork.png/revision/latest',
  },
  Night_on_the_Milky_Way: {
    id: 67,
    name: 'Night on the Milky Way',
    rarity: lightConeRarities.Five_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/98/Light_Cone_Night_on_the_Milky_Way_Icon.png/revision/latest',
    effect:
      'Meteor Swarm<p>For every enemy on the field, increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">9%/10.5%/12%/13.5%/15%</span>, up to 5 stacks. When an enemy is inflicted with Weakness Break, the DMG dealt by the wearer increases by <span style="color: rgb(255, 200, 112)">30%/35%/40%/45%/50%</span> for 1 turn.</p>',
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 26,
        base_def: 18,
      },
      level80: {
        base_hp: 1164,
        base_atk: 582,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d5/Light_Cone_Night_on_the_Milky_Way_Artwork.png/revision/latest',
  },
  In_the_Night: {
    id: 68,
    name: 'In the Night',
    rarity: lightConeRarities.Five_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7b/Light_Cone_In_the_Night_Icon.png/revision/latest',
    effect:
      'Flowers and Butterflies<p>Increases the wearer\'s CRIT Rate by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span>. While the wearer is in battle, for every 10 SPD that exceeds 100, the DMG of the wearer\'s Basic ATK and Skill is increased by <span style="color: rgb(255, 200, 112)">6%/7%/8%/9%/10%</span> and the CRIT DMG of their Ultimate is increased by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>. This effect can stack up to 6 time(s).</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5b/Light_Cone_In_the_Night_Artwork.png/revision/latest',
  },
  Something_Irreplaceable: {
    id: 69,
    name: 'Something Irreplaceable',
    rarity: lightConeRarities.Five_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e7/Light_Cone_Something_Irreplaceable_Icon.png/revision/latest',
    effect:
      'Kinship<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>. When the wearer defeats an enemy or is hit, immediately restores HP equal to <span style="color: rgb(255, 200, 112)">8%/9%/10%/11%/12%</span> of the wearer\'s ATK. At the same time, the wearer\'s DMG increases by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span> until the end of their next turn. This effect cannot stack and can only trigger 1 time per turn.</p>',
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 1164,
        base_atk: 529,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7a/Light_Cone_Something_Irreplaceable_Artwork.png/revision/latest',
  },
  But_The_Battle_Isnt_Over: {
    id: 70,
    name: "But The Battle Isn't Over",
    rarity: lightConeRarities.Five_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/97/Light_Cone_But_the_Battle_Isn%27t_Over_Icon.png/revision/latest',
    effect:
      'Heir<p>Increases the wearer\'s Energy Regeneration Rate by <span style="color: rgb(255, 200, 112)">10%/12%/14%/16%/18%</span> and regenerates 1 Skill Point when the wearer uses their Ultimate on an ally. This effect can be triggered after every 2 uses of the wearer\'s Ultimate. When the wearer uses their Skill, the next ally taking action deals <span style="color: rgb(255, 200, 112)">30%/35%/40%/45%/50%</span> more DMG for 1 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 1164,
        base_atk: 529,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9c/Light_Cone_But_the_Battle_Isn%27t_Over_Artwork.png/revision/latest',
  },
  In_the_Name_of_the_World: {
    id: 71,
    name: 'In the Name of the World',
    rarity: lightConeRarities.Five_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/20/Light_Cone_In_the_Name_of_the_World_Icon.png/revision/latest',
    effect:
      'Inheritor<p>Increases the wearer\'s DMG to debuffed enemies by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>. When the wearer uses their Skill, the Effect Hit Rate for this attack increases by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span>, and ATK increases by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/52/Light_Cone_In_the_Name_of_the_World_Artwork.png/revision/latest',
  },
  Moment_of_Victory: {
    id: 72,
    name: 'Moment of Victory',
    rarity: lightConeRarities.Five_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/13/Light_Cone_Moment_of_Victory_Icon.png/revision/latest',
    effect:
      'Verdict<p>Increases the wearer\'s DEF by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span> and Effect Hit Rate by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>. Increases the chance for the wearer to be attacked by enemies. When the wearer is attacked, increase their DEF by an additional <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span> until the end of the wearer\'s turn.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 21,
        base_def: 27,
      },
      level80: {
        base_hp: 1058,
        base_atk: 476,
        base_def: 595,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c1/Light_Cone_Moment_of_Victory_Artwork.png/revision/latest',
  },
  Before_Dawn: {
    id: 73,
    name: 'Before Dawn',
    rarity: lightConeRarities.Five_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/08/Light_Cone_Before_Dawn_Icon.png/revision/latest',
    effect:
      'Long Night<p>Increases the wearer\'s CRIT DMG by <span style="color: rgb(255, 200, 112)">36%/42%/48%/54%/60%</span>. Increases the wearer\'s Skill and Ultimate DMG by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span>. After the wearer uses their Skill or Ultimate, they gain Somnus Corpus. Upon triggering a follow-up attack, Somnus Corpus will be consumed and the follow-up attack DMG increases by <span style="color: rgb(255, 200, 112)">48%/56%/64%/72%/80%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/31/Light_Cone_Before_Dawn_Artwork.png/revision/latest',
  },
  Sleep_Like_the_Dead: {
    id: 74,
    name: 'Sleep Like the Dead',
    rarity: lightConeRarities.Five_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f2/Light_Cone_Sleep_Like_the_Dead_Icon.png/revision/latest',
    effect:
      'Sweet Dreams<p>Increases the wearer\'s CRIT DMG by <span style="color: rgb(255, 200, 112)">30%/35%/40%/45%/50%</span>. When the wearer\'s Basic ATK or Skill does not result in a CRIT Hit, increases their CRIT Rate by <span style="color: rgb(255, 200, 112)">36%/42%/48%/54%/60%</span> for 1 turn(s). This effect can only be triggered 1 time every 3 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/dd/Light_Cone_Sleep_Like_the_Dead_Artwork.png/revision/latest',
  },
  Time_Waits_for_No_One: {
    id: 75,
    name: 'Time Waits for No One',
    rarity: lightConeRarities.Five_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/28/Light_Cone_Time_Waits_for_No_One_Icon.png/revision/latest',
    effect:
      'Morn, Noon, Dusk, and Night<p>Increases the wearer\'s Max HP by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span> and Outgoing Healing by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>. When the wearer heals allies, record the amount of Outgoing Healing. When any ally launches an attack, a random attacked enemy takes additional DMG equal to <span style="color: rgb(255, 200, 112)">36%/42%/48%/54%/60%</span> of the recorded Outgoing Healing value. This additional DMG is of the same Type as the wearer\'s, is not affected by other buffs, and can only occur 1 time per turn.</p>',
    stats: {
      level1: {
        base_hp: 57,
        base_atk: 21,
        base_def: 21,
      },
      level80: {
        base_hp: 1270,
        base_atk: 476,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1c/Light_Cone_Time_Waits_for_No_One_Artwork.png/revision/latest',
  },
  On_the_Fall_of_an_Aeon: {
    id: 76,
    name: 'On the Fall of an Aeon',
    rarity: lightConeRarities.Five_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b2/Light_Cone_On_the_Fall_of_an_Aeon_Icon.png/revision/latest',
    effect:
      'Moth To Flames<p>Whenever the wearer attacks, increase their ATK by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span> in this battle, up to 4 time(s). When the wearer inflicts Weakness Break on enemies, the wearer\'s DMG increases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span> for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 24,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 529,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e2/Light_Cone_On_the_Fall_of_an_Aeon_Artwork.png/revision/latest',
  },
  Cruising_in_the_Stellar_Sea: {
    id: 77,
    name: 'Cruising in the Stellar Sea',
    rarity: lightConeRarities.Five_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ec/Light_Cone_Cruising_in_the_Stellar_Sea_Icon.png/revision/latest',
    effect:
      'Chase<p>Increases the wearer\'s CRIT rate by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span>, and increases their CRIT rate against enemies with HP less than or equal to 50% by an additional <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span>. When the wearer defeats an enemy, increase their ATK by <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 529,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/56/Light_Cone_Cruising_in_the_Stellar_Sea_Artwork.png/revision/latest',
  },
  Texture_of_Memories: {
    id: 78,
    name: 'Texture of Memories',
    rarity: lightConeRarities.Five_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/40/Light_Cone_Texture_of_Memories_Icon.png/revision/latest',
    effect:
      'Treasure<p>Increases the wearer\'s Effect RES by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span>. If the wearer is attacked and has no Shield, they gain a Shield equal to <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span> of their Max HP for 2 turn(s). This effect can only be triggered once every 3 turn(s). If the wearer has a Shield when attacked, the DMG they receive decreases by <span style="color: rgb(255, 200, 112)">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 19,
        base_def: 24,
      },
      level80: {
        base_hp: 1058,
        base_atk: 423,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/99/Light_Cone_Texture_of_Memories_Artwork.png/revision/latest',
  },
  Perfect_Timing: {
    id: 589,
    name: 'Perfect Timing',
    rarity: lightConeRarities.Four_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/83/Light_Cone_Perfect_Timing_Icon.png/revision/latest',
    effect:
      'Refraction of Sightline<p>Increases the wearer\'s Effect RES by <span style="color: #FFC870">16%/20%/24%/28%/32%</span> and increases Outgoing Healing by an amount that is equal to <span style="color: #FFC870">33%/36%/39%/42%/45%</span> of Effect RES. Outgoing Healing can be increased this way by up to <span style="color: #FFC870">15%/18%/21%/24%/27%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/25/Light_Cone_Perfect_Timing_Artwork.png/revision/latest',
  },
  Resolution_Shines_As_Pearls_of_Sweat: {
    id: 590,
    name: 'Resolution Shines As Pearls of Sweat',
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cd/Light_Cone_Resolution_Shines_As_Pearls_of_Sweat_Icon.png/revision/latest',
    effect:
      'Glance Back<p>When the wearer hits an enemy and if the hit enemy is not already Ensnared, then there is a <span style="color: #FFC870">60%/70%/80%/90%/100%</span> base chance to Ensnare the hit enemy. Ensnared enemies\' DEF decreases by <span style="color: #FFC870">12%/13%/14%/15%/16%</span> for 1 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bc/Light_Cone_Resolution_Shines_As_Pearls_of_Sweat_Artwork.png/revision/latest',
  },
  Trend_of_the_Universal_Market: {
    id: 591,
    name: 'Trend of the Universal Market',
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1a/Light_Cone_Trend_of_the_Universal_Market_Icon.png/revision/latest',
    effect:
      'A New Round of Shuffling<p>Increases the wearer\'s DEF by <span style="color: #FFC870">16%/20%/24%/28%/32%</span>. When the wearer is attacked, there is a 100% base chance to Burn the enemy. For each turn, the wearer deals DoT that is equal to <span style="color: #FFC870">40%/50%/60%/70%/80%</span> of the wearer\'s DEF for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 16,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 370,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b3/Light_Cone_Trend_of_the_Universal_Market_Artwork.png/revision/latest',
  },
  Subscribe_for_More: {
    id: 592,
    name: 'Subscribe for More!',
    rarity: lightConeRarities.Four_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c9/Light_Cone_Subscribe_for_More%21_Icon.png/revision/latest',
    effect:
      'Like Before You Leave!<p>Increases the DMG of the wearer\'s Basic ATK and Skill by <span style="color: #FFC870">24%/30%/36%/42%/48%</span>. This effect increases by an extra <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span> when the wearer\'s current Energy reaches its max level.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/44/Light_Cone_Subscribe_for_More%21_Artwork.png/revision/latest',
  },
  Dance_Dance_Dance: {
    id: 593,
    name: 'Dance! Dance! Dance!',
    rarity: lightConeRarities.Four_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cc/Light_Cone_Dance%21_Dance%21_Dance%21_Icon.png/revision/latest',
    effect:
      'Cannot Stop It!<p>When the wearer uses their Ultimate, all allies\' actions are Advanced Forward by <span style="color: #FFC870">16%/18%/20%/22%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 19,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fb/Light_Cone_Dance%21_Dance%21_Dance%21_Artwork.png/revision/latest',
  },
  Under_the_Blue_Sky: {
    id: 594,
    name: 'Under the Blue Sky',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fe/Light_Cone_Under_the_Blue_Sky_Icon.png/revision/latest',
    effect:
      'Rye Under the Sun<p>Increases the wearer\'s ATK by <span style="color: #FFC870">16%/20%/24%/28%/32%</span>. When the wearer defeats an enemy, the wearer\'s CRIT Rate increases by <span style="color: #FFC870">12%/15%/18%/21%/24%</span> for 3 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/24/Light_Cone_Under_the_Blue_Sky_Artwork.png/revision/latest',
  },
  Geniuses_Repose: {
    id: 595,
    name: "Geniuses' Repose",
    rarity: lightConeRarities.Four_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fa/Light_Cone_Geniuses%27_Repose_Icon.png/revision/latest',
    effect:
      'Each Now Has a Role to Play<p>Increases the wearer\'s ATK by <span style="color: #FFC870">16%/20%/24%/28%/32%</span>. When the wearer defeats an enemy, the wearer\'s CRIT DMG increases by <span style="color: #FFC870">24%/30%/36%/42%/48%</span> for 3 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8c/Light_Cone_Geniuses%27_Repose_Artwork.png/revision/latest',
  },
  Quid_Pro_Quo: {
    id: 596,
    name: 'Quid Pro Quo',
    rarity: lightConeRarities.Four_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/06/Light_Cone_Quid_Pro_Quo_Icon.png/revision/latest',
    effect:
      'Enjoy With Rapture<p>At the start of the wearer\'s turn, regenerates <span style="color: #FFC870">8/10/12/14/16</span> Energy for a randomly chosen ally (excluding the wearer) whose current Energy is lower than 50%.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cf/Light_Cone_Quid_Pro_Quo_Artwork.png/revision/latest',
  },
  Fermata: {
    id: 597,
    name: 'Fermata',
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/09/Light_Cone_Fermata_Icon.png/revision/latest',
    effect:
      'Semibreve Rest<p>Increases the Break Effect dealt by the wearer by <span style="color: #FFC870">16%/20%/24%/28%/32%</span>, and increases their DMG to enemies afflicted with Shock or Wind Shear by <span style="color: rgb(255, 200, 112)">16%/20%/24%/28%/32%</span>. This also applies to DoT.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/73/Light_Cone_Fermata_Artwork.png/revision/latest',
  },
  We_Are_Wildfire: {
    id: 598,
    name: 'We Are Wildfire',
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cf/Light_Cone_We_Are_Wildfire_Icon.png/revision/latest',
    effect:
      'Teary-Eyed<p>At the start of the battle, the DMG dealt to all allies decreases by <span style="color: rgb(255, 200, 112)">8%/10%/12%/14%/16%</span> for 5 turn(s). At the same time, immediately restores HP to all allies equal to <span style="color: rgb(255, 200, 112)">30%/35%/40%/45%/50%</span> of the respective HP difference between the characters\' Max HP and current HP.</p>',
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 21,
        base_def: 21,
      },
      level80: {
        base_hp: 740,
        base_atk: 476,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/22/Light_Cone_We_Are_Wildfire_Artwork.png/revision/latest',
  },
  River_Flows_in_Spring: {
    id: 599,
    name: 'River Flows in Spring',
    rarity: lightConeRarities.Four_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/42/Light_Cone_River_Flows_in_Spring_Icon.png/revision/latest',
    effect:
      'Stave Off the Lingering Cold<p>After entering battle, increases the wearer\'s SPD by <span style="color: #FFC870">8%/9%/10%/11%/12%</span> and DMG by <span style="color: #FFC870">12%/15%/18%/21%/24%</span>. When the wearer takes DMG, this effect will disappear. This effect will resume after the end of the wearer\'s next turn.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a0/Light_Cone_River_Flows_in_Spring_Artwork.png/revision/latest',
  },
  Past_and_Future: {
    id: 600,
    name: 'Past and Future',
    rarity: lightConeRarities.Four_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ee/Light_Cone_Past_and_Future_Icon.png/revision/latest',
    effect:
      'Kites From the Past<p>When the wearer uses their Skill, then the next ally taking action (except the wearer) deals <span style="color: #FFC870">16%/20%/24%/28%/32%</span> increased DMG for 1 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 19,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 423,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b9/Light_Cone_Past_and_Future_Artwork.png/revision/latest',
  },
  Adversarial: {
    id: 601,
    name: 'Adversarial',
    rarity: lightConeRarities.Three_Star,
    path: paths.Hunt,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e1/Light_Cone_Adversarial_Icon.png/revision/latest',
    effect:
      'Alliance<p>When the wearer defeats an enemy, increases SPD by <span style="color: #FFC870">10%/12%/14%/16%/18%</span> for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 16,
        base_def: 12,
      },
      level80: {
        base_hp: 740,
        base_atk: 370,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3c/Light_Cone_Adversarial_Artwork.png/revision/latest',
  },
  Sagacity: {
    id: 602,
    name: 'Sagacity',
    rarity: lightConeRarities.Three_Star,
    path: paths.Erudition,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e7/Light_Cone_Sagacity_Icon.png/revision/latest',
    effect:
      'Genius<p>When the wearer uses their Ultimate, increases ATK by <span style="color: #FFC870">24%/30%/36%/42%/48%</span> for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 16,
        base_def: 12,
      },
      level80: {
        base_hp: 740,
        base_atk: 370,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d7/Light_Cone_Sagacity_Artwork.png/revision/latest',
  },
  Pioneering: {
    id: 603,
    name: 'Pioneering',
    rarity: lightConeRarities.Three_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/41/Light_Cone_Pioneering_Icon.png/revision/latest',
    effect:
      'IPC<p>When the wearer Breaks an enemy\'s Weakness, the wearer restores HP by <span style="color: #FFC870">12%/14%/16%/18%/20%</span> of their Max HP.</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 12,
        base_def: 12,
      },
      level80: {
        base_hp: 952,
        base_atk: 264,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/61/Light_Cone_Pioneering_Artwork.png/revision/latest',
  },
  Multiplication: {
    id: 604,
    name: 'Multiplication',
    rarity: lightConeRarities.Three_Star,
    path: paths.Abundance,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bc/Light_Cone_Multiplication_Icon.png/revision/latest',
    effect:
      'Denizens of Abundance<p>After the wearer uses their Basic ATK, their next action will be Advanced Forward by <span style="color: #FFC870">12%/14%/16%/18%/20%</span>.</p><p></p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 14,
        base_def: 9,
      },
      level80: {
        base_hp: 952,
        base_atk: 317,
        base_def: 198,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/91/Light_Cone_Multiplication_Artwork.png/revision/latest',
  },
  Mediation: {
    id: 605,
    name: 'Mediation',
    rarity: lightConeRarities.Three_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a6/Light_Cone_Mediation_Icon.png/revision/latest',
    effect:
      'Family<p>Upon battle entry, all allies receive <span style="color: #FFC870">12/14/16/18/20</span> increased SPD for 1 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 14,
        base_def: 12,
      },
      level80: {
        base_hp: 846,
        base_atk: 317,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1c/Light_Cone_Mediation_Artwork.png/revision/latest',
  },
  Mutual_Demise: {
    id: 606,
    name: 'Mutual Demise',
    rarity: lightConeRarities.Three_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4b/Light_Cone_Mutual_Demise_Icon.png/revision/latest',
    effect:
      'Legion<p>If the wearer\'s current HP is lower than 80%, CRIT Rate increases by <span style="color: #FFC870">12%/15%/18%/21%/24%</span>.</p>',
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 16,
        base_def: 9,
      },
      level80: {
        base_hp: 846,
        base_atk: 370,
        base_def: 198,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3b/Light_Cone_Mutual_Demise_Artwork.png/revision/latest',
  },
  Hidden_Shadow: {
    id: 607,
    name: 'Hidden Shadow',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5d/Light_Cone_Hidden_Shadow_Icon.png/revision/latest',
    effect: `Mechanism<p>After using Skill, the wearer's next Basic ATK deals Additional DMG equal to <span style="color: rgb(255, 200, 112)">60%/75%/90%/105%/120%</span> of ATK to the target enemy.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 14, base_def: 12 },
      level80: { base_hp: 846, base_atk: 317, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8e/Light_Cone_Hidden_Shadow_Artwork.png/revision/latest',
  },
  Incessant_Rain: {
    id: 805,
    name: 'Incessant Rain',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/ac/Light_Cone_Incessant_Rain_Icon.png/revision/latest',
    effect: `Mirage of Reality<p>Increases the wearer’s Effect Hit Rate by <span style="color: #FFC870">24%/28%/32%/36%/40%</span>. When the wearer deals DMG to an enemy that currently has 3 or more debuffs, increases the wearer’s CRIT Rate by <span style="color: #FFC870">12%/14%/16%/18%/20%</span>. After the wearer uses their Basic ATK, Skill, or Ultimate, there is a 100% base chance to implant Aether Code on a random target that has been hit by the attack and also does not currently have an Aether Code on it. Targets with Aether Code receive <span style="color: #FFC870">12%/14%/16%/18%/20%</span> increased DMG for 1 turn.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/41/Light_Cone_Incessant_Rain_Artwork.png/revision/latest',
  },
  Echoes_of_the_Coffin: {
    id: 806,
    name: 'Echoes of the Coffin',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4b/Light_Cone_Echoes_of_the_Coffin_Icon.png/revision/latest',
    effect: `Thorns<p>Increases the wearer's ATK by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>. After the wearer uses an attack, for each different enemy target the wearer hits, regenerates <span style="color: rgb(255, 200, 112)">3/3.5/4/4.5/5</span> Energy. Each attack can regenerate Energy up to 3 times this way. After the wearer uses their Ultimate, all allies gain <span style="color: rgb(255, 200, 112)">12/14/16/18/20</span> SPD for 1 turn.</p>`,
    path: paths.Abundance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 52, base_atk: 26, base_def: 18 },
      level80: { base_hp: 1164, base_atk: 582, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0b/Light_Cone_Echoes_of_the_Coffin_Artwork.png/revision/latest',
  },
  Before_the_Tutorial_Mission_Starts: {
    id: 807,
    name: 'Before the Tutorial Mission Starts',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/53/Light_Cone_Before_the_Tutorial_Mission_Starts_Icon.png/revision/latest',
    effect: `Quick on the Draw<p>Increases the wearer's Effect Hit Rate by <span style="color: #FFC870">20%/25%/30%/35%/40%</span>. When the wearer attacks enemies that have reduced DEF, regenerates <span style="color: #FFC870">4/5/6/7/8</span> Energy.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5c/Light_Cone_Before_the_Tutorial_Mission_Starts_Artwork.png/revision/latest',
  },
  The_Unreachable_Side: {
    id: 1230,
    name: 'The Unreachable Side',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d3/Light_Cone_The_Unreachable_Side_Icon.png/revision/latest',
    effect: `Unfulfilled Yearning<p>Increases the wearer's CRIT Rate by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span> and and increases their Max HP by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span>. After the wearer is attacked or consumes their own HP, increases the wearer's DMG by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>. This effect is removed after the wearer uses an attack.</p>`,
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 57, base_atk: 26, base_def: 15 },
      level80: { base_hp: 1270, base_atk: 582, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fb/Light_Cone_The_Unreachable_Side_Artwork.png/revision/latest',
  },
  Patience_Is_All_You_Need: {
    id: 1231,
    name: 'Patience Is All You Need',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a7/Light_Cone_Patience_Is_All_You_Need_Icon.png/revision/latest',
    effect: `Spider Web<p>Increases DMG dealt by the wearer by <span style="color: #FFC870">24%/28%/32%/36%/40%</span>. After every attack unleashed by the wearer, the wearer's SPD increases by <span style="color: #FFC870">4.8%/5.6%/6.4%/7.2%/8%</span>, stacking up to <span style="color: #FFC870">3 </span>times. If the wearer hits an enemy target that is not afflicted by <span style="color: rgb(255, 200, 112)">Erode</span>, there is a 100% base chance to inflict <span style="color: rgb(255, 200, 112)">Erode </span>on the target. Enemies afflicted with <span style="color: rgb(255, 200, 112)">Erode </span>are also considered to be <span style="color: rgb(223, 84, 255)">Shocked</span> and will receive <span style="color: rgb(223, 84, 255)">Lightning DoT</span> at the start of each turn equal to <span style="color: #FFC870">60%/70%/80%/90%/100%</span> of the wearer's ATK, lasting for <span style="color: #FFC870">1</span> turn.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ec/Light_Cone_Patience_Is_All_You_Need_Artwork.png/revision/latest',
  },
  Brighter_Than_the_Sun: {
    id: 1398,
    name: 'Brighter Than the Sun',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f5/Light_Cone_Brighter_Than_the_Sun_Icon.png/revision/latest',
    effect: `Defiant Till Death<p>Increases the wearer's CRIT Rate by <span style="color: #FFC870">18%/21%/24%/27%/30%</span>. When the wearer uses Basic ATK, they will gain one stack of Dragon's Call for 2 turns. Each stack of Dragon's Call increases the wearer's ATK by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span> and Energy Regeneration Rate by <span style="color: #FFC870">6%/7%/8%/9%/10%</span>. Dragon's Call can be stacked up to 2 times.</p>`,
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 28, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 635, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a1/Light_Cone_Brighter_Than_the_Sun_Artwork.png/revision/latest',
  },
  She_Already_Shut_Her_Eyes: {
    id: 1399,
    name: 'She Already Shut Her Eyes',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/16/Light_Cone_She_Already_Shut_Her_Eyes_Icon.png/revision/latest',
    effect: `Visioscape<p>Increases the wearer's Max HP by <span style="color: #FFC870">24%</span> and Energy Regeneration Rate by <span style="color: #FFC870">12%</span>. When the wearer's HP is decreased, increases the DMG of all allies by <span style="color: #FFC870">9%</span> for <span style="color: #FFC870">2 </span>turns.</p><p>At the beginning of each wave, restores HP equal to<span style="color: #FFC870"> 80%</span> of HP already lost by the character themselves for team.</p>`,
    path: paths.Preservation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 58, base_atk: 19, base_def: 24 },
      level80: { base_hp: 1270, base_atk: 423, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/59/Light_Cone_She_Already_Shut_Her_Eyes_Artwork.png/revision/latest',
  },
  Solitary_Healing: {
    id: 1400,
    name: 'Solitary Healing',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/51/Light_Cone_Solitary_Healing_Icon.png/revision/latest',
    effect: `Chaos Elixir<p>Increases the wearer's Break Effect by <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span>. When the wearer uses their Ultimate, increases DoT dealt by the wearer by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>, lasting for 2 turn(s). When a target enemy suffering from DoT imposed by the wearer is defeated, regenerates <span style="color: rgb(255, 200, 112)">4/4/5/5/6</span> Energy for the wearer.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4a/Light_Cone_Solitary_Healing_Artwork.png/revision/latest',
  },
  Worrisome_Blissful: {
    id: 1544,
    name: 'Worrisome, Blissful',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2f/Light_Cone_Worrisome%2C_Blissful_Icon.png/revision/latest',
    effect:
      'One At A Time<p>Increases the wearer\'s CRIT Rate by <span style="color: rgb(255, 200, 112)">18%/21%/24%/27%/30%</span> and their follow-up attacks\' DMG by <span style="color: rgb(255, 200, 112)">30%/35%/40%/45%/50%</span>. After the wearer uses a follow-up attack, apply the Tame state to the target, stacking up to 2 stacks. When allies hit enemy targets under the Tame state, every Tame stack increases the CRIT DMG dealt by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/74/Light_Cone_Worrisome%2C_Blissful_Artwork.png/revision/latest',
  },
  I_Shall_Be_My_Own_Sword: {
    id: 1545,
    name: 'I Shall Be My Own Sword',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/80/Light_Cone_I_Shall_Be_My_Own_Sword_Icon.png/revision/latest',
    effect:
      'With This Evening Jade<p>Increases the wearer\'s CRIT DMG by <span style="color: rgb(255, 200, 112)">20%/23%/26%/29%/32%</span>. When an ally gets attacked or loses HP, the wearer gains 1 stack of Eclipse, up to a max of 3 stacks. Each stack of Eclipse increases the DMG of the wearer\'s next attack by <span style="color: rgb(255, 200, 112)">14%/16.5%/19%/21.5%/24%</span>. When 3 stacks are reached, additionally enables the attack to ignore <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span> of the enemy\'s DEF. This effect will be removed after the wearer uses an attack.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 52, base_atk: 26, base_def: 18 },
      level80: { base_hp: 1164, base_atk: 582, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0f/Light_Cone_I_Shall_Be_My_Own_Sword_Artwork.png/revision/latest',
  },
  An_Instant_Before_A_Gaze: {
    id: 1595,
    name: 'An Instant Before A Gaze',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b3/Light_Cone_An_Instant_Before_A_Gaze_Icon.png/revision/latest',
    effect:
      'A Knight\'s Pilgrimage<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">36%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">48%</span>/<span style="color: #FFC870">54%</span>/<span style="color: #FFC870">60%</span>. When the wearer uses Ultimate, increases the wearer\'s Ultimate DMG based on their Max Energy. Each point of Energy increases the Ultimate DMG by <span style="color: #FFC870">0.36%/0.42%</span>/<span style="color: #FFC870">0.48%</span>/<span style="color: #FFC870">0.54%</span>/<span style="color: #FFC870">0.6%</span>, up to 180 points of Energy.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/09/Light_Cone_An_Instant_Before_A_Gaze_Artwork.png/revision/latest',
  },
  Hey_Over_Here: {
    id: 1596,
    name: 'Hey, Over Here',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bf/Light_Cone_Hey%2C_Over_Here_Icon.png/revision/latest',
    effect:
      'I\'m Not Afraid!<p>Increases the wearer\'s Max HP by <span style="color: #FFC870">8%/9%/10%/11%/12%</span>. Increases Outgoing Healing when the wearer uses their Skill by <span style="color: #FFC870">16%/19%/22%/25%/28%</span>, lasting for 2 turns.</p>',
    path: paths.Abundance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 19, base_def: 18 },
      level80: { base_hp: 952, base_atk: 423, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bd/Light_Cone_Hey%2C_Over_Here_Artwork.png/revision/latest',
  },
  Night_of_Fright: {
    id: 1602,
    name: 'Night of Fright',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/ae/Light_Cone_Night_of_Fright_Icon.png/revision/latest',
    effect:
      'Deep, Deep Breaths<p>Increases the wearer\'s Energy Regeneration Rate by <span style="color: #FFC870">12%/14%/16%/18%/20%</span>. When any ally uses their Ultimate, restores HP to them equal to <span style="color: #FFC870">10%/11%/12%/13%/14%</span> of their Max HP. When the wearer provides healing for allies, increases the healed ally\'s ATK by <span style="color: #FFC870">2.4%/2.8%/3.2%/3.6%/4.0%</span>. This effect can stack up to 5 times and lasts for 2 turn(s).</p>',
    path: paths.Abundance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 52, base_atk: 21, base_def: 24 },
      level80: { base_hp: 1164, base_atk: 476, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/21/Light_Cone_Night_of_Fright_Artwork.png/revision/latest',
  },
  Past_Self_in_Mirror: {
    id: 1822,
    name: 'Past Self in Mirror',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a0/Light_Cone_Past_Self_in_Mirror_Icon.png/revision/latest',
    effect:
      'The Plum Fragrance In My Bones<p>Increases the wearer\'s Break Effect by <span style="color: #FFC870">60%/70%/80%/90%/100%</span>. When the wearer uses their Ultimate, increases all allies\' DMG by <span style="color: #FFC870">24%/28%/32%/36%/40%</span>, lasting for 3 turn(s). Should the wearer\'s Break Effect exceed or equal 150%, 1 Skill Point will be recovered. At the start of each wave, all allies regenerate <span style="color: #FFC870">10/12.5/15/17.5/20</span> Energy immediately. Effects of the same type cannot stack.</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 24 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8e/Light_Cone_Past_Self_in_Mirror_Artwork.png/revision/latest',
  },
  Baptism_of_Pure_Thought: {
    id: 1823,
    name: 'Baptism of Pure Thought',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d9/Light_Cone_Baptism_of_Pure_Thought_Icon.png/revision/latest',
    effect:
      'Mental Training<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">20%/23%/26%/29%/32%</span>. For every debuff on the enemy target, the wearer\'s CRIT DMG dealt against this target increases by <span style="color: #FFC870">8%/9%/10%/11%/12%</span>, stacking up to 3 times. When using Ultimate to attack the enemy target, the wearer receives the Disputation effect, which increases DMG dealt by <span style="color: #FFC870">36%/42%/48%/54%/60%</span> and enables their follow-up attacks to ignore <span style="color: #FFC870">24%/28%/32%/36%/40%</span> of the target\'s DEF. This effect lasts for 2 turns.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cc/Light_Cone_Baptism_of_Pure_Thought_Artwork.png/revision/latest',
  },
  What_Is_Real: {
    id: 1928,
    name: 'What Is Real?',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/03/Light_Cone_What_Is_Real_Icon.png/revision/latest',
    effect:
      'Hypothesis<p>Increases the wearer\'s Break Effect by <span style="color: rgb(255, 200, 112)">24%/30%/36%/42%/48%</span>. A<span style="color: rgba(255, 255, 255, 0.85)">fter using Basic ATK, restores HP for the wearer by an amount equal to </span><span style="color: #FFC870">2%/2.5%/3%/3.5%/4%</span><span style="color: rgba(255, 255, 255, 0.85)"> of Max HP plus 800.</span></p>',
    path: paths.Abundance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 19, base_def: 15 },
      level80: { base_hp: 1058, base_atk: 423, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/72/Light_Cone_What_Is_Real_Artwork.png/revision/latest',
  },
  Dreamville_Adventure: {
    id: 1929,
    name: 'Dreamville Adventure',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/12/Light_Cone_Dreamville_Adventure_Icon.png/revision/latest',
    effect:
      'Solidarity<p>After the wearer uses a Basic ATK, Skill, or Ultimate, all allies gain Childishness, which increases the DMG dealt by the corresponding ability they used by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>. Childishness only takes effect with the most recent ability used by the wearer and cannot be stacked.</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 19, base_def: 18 },
      level80: { base_hp: 952, base_atk: 423, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f2/Light_Cone_Dreamville_Adventure_Artwork.png/revision/latest',
  },
  Final_Victor: {
    id: 1930,
    name: 'Final Victor',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/82/Light_Cone_Final_Victor_Icon.png/revision/latest',
    effect:
      'All In<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>. When the wearer lands a CRIT hit on enemies, they will gain a stack of Good Fortune. This effect can be stacked 4 time(s). Every stack of Good Fortune the wearer has will increase their CRIT DMG by <span style="color: rgb(255, 200, 112)">8%/9%/10%/11%/12%</span>. Good Fortune will be removed at the end of the wearer\'s turn.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c1/Light_Cone_Final_Victor_Artwork.png/revision/latest',
  },
  Flames_Afar: {
    id: 1931,
    name: 'Flames Afar',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/39/Light_Cone_Flames_Afar_Icon.png/revision/latest',
    effect:
      'Deflagration<p>When the HP lost by the wearer during a single attack exceeds 25% of their Max HP, or if the HP they consume is greater than 25% of their Max HP, then immediately heals them for 15% of their Max HP while also increasing the DMG they deal by <span style="color: rgb(255, 200, 112)">25%/31.25%/37.5%/43.75%/50%</span> for 2 turn(s). This effect can only be triggered once every 3 turn(s).</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 21, base_def: 12 },
      level80: { base_hp: 1058, base_atk: 476, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f3/Light_Cone_Flames_Afar_Artwork.png/revision/latest',
  },
  Destinys_Threads_Forewoven: {
    id: 1932,
    name: "Destiny's Threads Forewoven",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/68/Light_Cone_Destiny%27s_Threads_Forewoven_Icon.png/revision/latest',
    effect:
      'Insight<p>Increases the wearer\'s Effect RES by <span style="color: rgb(255, 200, 112)">12%/14%/16%/18%/20%</span>. For every 100 of DEF the wearer has, increases the DMG dealt by <span style="color: rgb(255, 200, 112)">0.8%/0.9%/1.1%/1.1%/1.2%</span> to a max increase of <span style="color: rgb(255, 200, 112)">32%/36%/40%/44%/48%</span>.</p>',
    path: paths.Preservation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 16, base_def: 21 },
      level80: { base_hp: 952, base_atk: 370, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8d/Light_Cone_Destiny%27s_Threads_Forewoven_Artwork.png/revision/latest',
  },
  The_Day_The_Cosmos_Fell: {
    id: 1933,
    name: 'The Day The Cosmos Fell',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ee/Light_Cone_The_Day_The_Cosmos_Fell_Icon.png/revision/latest',
    effect:
      'Stratagem<p>Increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">16%/18%/20%/22%/24%</span>. When the wearer uses an attack and affects no fewer than 2 attacked enemies with a corresponding Weakness, the wearer\'s CRIT DMG increases by <span style="color: rgb(255, 200, 112)">20%/25%/30%/35%/40%</span> for 2 turn(s).</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/58/Light_Cone_The_Day_The_Cosmos_Fell_Artwork.png/revision/latest',
  },
  Its_Showtime: {
    id: 1934,
    name: "It's Showtime",
    rarity: lightConeRarities.Four_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5a/Light_Cone_It%27s_Showtime_Icon.png/revision/latest',
    effect:
      'Self-Amusement<p>When the wearer inflicts a debuff on an enemy, they gain a stack of Trick. Every stack of Trick increases the wearer\'s DMG dealt by <span style="color: rgb(255, 200, 112)">6%/7%/8%/9%/10%</span> for a max of 3 stack(s). This effect lasts for 1 turn(s). When the wearer\'s Effect Hit Rate is greater than or equal to 80%, increases ATK by <span style="color: rgb(255, 200, 112)">20%/24%/28%/32%/36%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 21,
        base_def: 12,
      },
      level80: {
        base_hp: 1058,
        base_atk: 476,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/33/Light_Cone_It%27s_Showtime_Artwork.png/revision/latest',
  },
  Indelible_Promise: {
    id: 1935,
    name: 'Indelible Promise',
    rarity: lightConeRarities.Four_Star,
    path: paths.Destruction,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/05/Light_Cone_Indelible_Promise_Icon.png/revision/latest',
    effect:
      'Inheritance<p>Increases the wearer\'s Break Effect by <span style="color: #FFC870">28%/35%/42%/49%/56%</span>. When the wearer uses their Ultimate, increases CRIT Rate by <span style="color: #FFC870">15%/18.75%/22.5%/26.25%/30%</span>, lasting for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4f/Light_Cone_Indelible_Promise_Artwork.png/revision/latest',
  },
  Earthly_Escapade: {
    id: 1936,
    name: 'Earthly Escapade',
    rarity: lightConeRarities.Five_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8c/Light_Cone_Earthly_Escapade_Icon.png/revision/latest',
    effect:
      'Capriciousness<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">32%/39%/46%/53%/60%</span>. At the start of the battle, the wearer gains Mask, lasting for 3 turn(s). While the wearer has Mask, the wearer\'s allies have their CRIT Rate increased by <span style="color: #FFC870">10%/11%/12%/13%/14%</span> and their CRIT DMG increased by <span style="color: #FFC870">28%/35%/42%/49%/56%</span>. For every 1 Skill Point the wearer recovers (including Skill Points that exceed the limit), they gain 1 stack of Radiant Flame. And when the wearer has 4 stacks of Radiant Flame, all the stacks are removed, and they gain Mask for 4 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 53,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 1164,
        base_atk: 529,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ed/Light_Cone_Earthly_Escapade_Artwork.png/revision/latest',
  },
  Reforged_Remembrance: {
    id: 1937,
    name: 'Reforged Remembrance',
    rarity: lightConeRarities.Five_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/57/Light_Cone_Reforged_Remembrance_Icon.png/revision/latest',
    effect:
      'Crystallize<p>Increases the wearer\'s Effect Hit Rate by <span style="color: #FFC870">40%/45%/50%/55%60%</span>. When the wearer deals DMG to an enemy inflicted with Wind Shear, Burn, Shock, or Bleed, each respectively grants 1 stack of Prophet, stacking up to 4 time(s). In a single battle, only 1 stack of Prophet can be granted for each type of DoT. Every stack of Prophet increases wearer\'s ATK by <span style="color: #FFC870">5%/6%/7%/8%/9%</span> and enables the DoT dealt to ignore <span style="color: #FFC870">7.2%/7.9%/8.6%/9.3%/10%</span> of the target\'s DEF.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1f/Light_Cone_Reforged_Remembrance_Artwork.png/revision/latest',
  },
  Inherently_Unjust_Destiny: {
    id: 2369,
    name: 'Inherently Unjust Destiny',
    rarity: lightConeRarities.Five_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/6a/Light_Cone_Inherently_Unjust_Destiny_Icon.png/revision/latest',
    effect:
      'All-In<p>Increases the wearer\'s DEF by <span style="color: #FFC870">40</span><span style="color: rgb(255, 200, 112)">%/46%/52%/58%/64%</span>. When the wearer provides a Shield to an ally, the wearer\'s CRIT DMG increases by <span style="color: rgb(255, 200, 112)">40%/46%/52%/58%/64%</span>, lasting for 2 turn(s). When the wearer\'s follow-up attack hits an enemy target, there is a <span style="color: #FFC870">100%/115</span><span style="color: rgb(255, 200, 112)">%/130%/145%/160%</span> base chance to increase the DMG taken by the attacked enemy target by <span style="color: #FFC870">10%/</span><span style="color: rgb(255, 200, 112)">11.5%/13%/14.5%/16%</span>, lasting for 2 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 19,
        base_def: 30,
      },
      level80: {
        base_hp: 1058,
        base_atk: 423,
        base_def: 661,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b9/Light_Cone_Inherently_Unjust_Destiny_Artwork.png/revision/latest',
  },
  Along_the_Passing_Shore: {
    id: 2370,
    name: 'Along the Passing Shore',
    rarity: lightConeRarities.Five_Star,
    path: paths.Nihility,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b6/Light_Cone_Along_the_Passing_Shore_Icon.png/revision/latest',
    effect:
      'Steerer<p>Increases the wearer\'s CRIT DMG by <span style="color: rgb(255, 200, 112)">36%/42%/48%/54%/60%</span>. When the wearer hits the enemy target, inflicts Mirage Fizzle on the enemy, lasting for 1 turn. Each time the wearer attacks, this effect can only trigger 1 time on each target. The wearer deals <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span> increased DMG to targets afflicted with Mirage Fizzle, and DMG dealt by the wearer\'s Ultimate additionally increases by <span style="color: rgb(255, 200, 112)">24%/28%/32%/36%/40%</span>.</p>',
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 28,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 635,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7d/Light_Cone_Along_the_Passing_Shore_Artwork.png/revision/latest',
  },
  Concert_for_Two: {
    id: 2371,
    name: 'Concert for Two',
    rarity: lightConeRarities.Four_Star,
    path: paths.Preservation,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c4/Light_Cone_Concert_for_Two_Icon.png/revision/latest',
    effect:
      'Inspire<p>Increases the wearer\'s DEF by <span style="color: #FFC870">16</span><span style="color: rgb(255, 200, 112)">%/20%/24%/28%/32%</span>. For every on-field character that has a Shield, the DMG dealt by the wearer increases by <span style="color: #FFC870">4%/5</span><span style="color: rgb(255, 200, 112)">%/6%/7%/8%</span>.</p><p></p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 16,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 370,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9d/Light_Cone_Concert_for_Two_Artwork.png/revision/latest',
  },
  Flowing_Nightglow: {
    id: 2500,
    name: 'Flowing Nightglow',
    rarity: lightConeRarities.Five_Star,
    path: paths.Harmony,
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3b/Light_Cone_Flowing_Nightglow_Icon.png/revision/latest',
    effect:
      'Pacify<p>Every time an ally attacks, the wearer gains 1 stack of Cantillation. Each stack of Cantillation increases the wearer\'s Energy Regeneration Rate by <span style="color: #FFC870">3.0/3.5/4.0/4.5/5.0%</span>, stacking up to 5 time(s). When the wearer uses their Ultimate, removes Cantillation and gains Cadenza. Cadenza increases the Wearer\'s ATK by <span style="color: #FFC870">48/60/72/84/96%</span> and increases all allies\' DMG dealt by <span style="color: #FFC870">24/28/32/36/40%</span>, lasting for 1 turn(s).</p>',
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 28,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 635,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/82/Light_Cone_Flowing_Nightglow_Artwork.png/revision/latest',
  },
  Sailing_Towards_A_Second_Life: {
    id: 2501,
    name: 'Sailing Towards A Second Life',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/71/Light_Cone_Sailing_Towards_a_Second_Life_Icon.png/revision/latest',
    effect: `Rough Water<p>Increases the wearer's Break Effect by <span style="color: #FFC870">60</span>/<span style="color: #FFC870">70</span>/<span style="color: #FFC870">80</span>/<span style="color: #FFC870">90</span>/<span style="color: #FFC870">100%</span>. The Break DMG dealt by the wearer ignores 20/23/26/29/32% of the target's DEF. When the wearer's Break Effect in battle is at 150% or greater, increases their SPD by <span style="color: #FFC870">12</span>/<span style="color: #FFC870">14</span>/<span style="color: #FFC870">16</span>/<span style="color: #FFC870">18</span>/<span style="color: #FFC870">20%</span>.</p>`,
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/01/Light_Cone_Sailing_Towards_a_Second_Life_Artwork.png/revision/latest',
  },
  For_Tomorrows_Journey: {
    id: 2502,
    name: "For Tomorrow's Journey",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/85/Light_Cone_For_Tomorrow%27s_Journey_Icon.png/revision/latest',
    effect: `Bonds<p>Increases the wearer's ATK by <span style="color: #FFC870">16/20/24/28/32%</span>. After the wearer uses their Ultimate, increases their DMG dealt by <span style="color: #FFC870">18/21/24/27/30%</span>, lasting for 1 turn(s).</p>`,
    path: paths.Harmony,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a0/Light_Cone_For_Tomorrow%27s_Journey_Artwork.png/revision/latest',
  },
  Boundless_Choreo: {
    id: 2503,
    name: 'Boundless Choreo',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/82/Light_Cone_Boundless_Choreo_Icon.png/revision/latest',
    effect: `Scrutinize<p>Increase the wearer's CRIT Rate by <span style="color: #FFC870">8%/10%/12%/14%/16%</span>. The wearer deals <span style="color: #FFC870">24%/30%/36%/42%/48%</span> more CRIT DMG to enemies that are currently Slowed or have reduced DEF.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 42, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/30/Light_Cone_Boundless_Choreo_Artwork.png/revision/latest',
  },
  Whereabouts_Should_Dreams_Rest: {
    id: 2645,
    name: 'Whereabouts Should Dreams Rest',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/62/Light_Cone_Whereabouts_Should_Dreams_Rest_Icon.png/revision/latest',
    effect: `Metamorphosis<p>Increases the wearer's Break Effect by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>. When the wearer deals Break DMG to an enemy target, inflicts Routed on the enemy, lasting for 2 turn(s). Targets afflicted with Routed receive <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40% </span>increased Break DMG from the wearer, and their SPD is lowered by 20%. Effects of the similar type cannot be stacked.</p>`,
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 52, base_atk: 21, base_def: 24 },
      level80: { base_hp: 1164, base_atk: 476, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/31/Light_Cone_Whereabouts_Should_Dreams_Rest_Artwork.png/revision/latest',
  },
  Yet_Hope_Is_Priceless: {
    id: 2646,
    name: 'Yet Hope Is Priceless',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5e/Light_Cone_Yet_Hope_Is_Priceless_Icon.png/revision/latest',
    effect: `Promise<p>Increases the wearer's CRIT Rate by <span style="color: rgb(255, 200, 112)">16%</span>/<span style="color: rgb(255, 200, 112)">19%</span>/<span style="color: rgb(255, 200, 112)">22%</span>/<span style="color: rgb(255, 200, 112)">25%</span>/<span style="color: rgb(255, 200, 112)">28%</span>. While the wearer is in battle, for every 20% CRIT DMG that exceeds 120%, the DMG dealt by follow-up attack increases by <span style="color: rgb(255, 200, 112)">12%</span>/<span style="color: rgb(255, 200, 112)">14%</span>/<span style="color: rgb(255, 200, 112)">16%</span>/<span style="color: rgb(255, 200, 112)">18%</span>/<span style="color: rgb(255, 200, 112)">20%</span>. This effect can stack up to 4 time(s). When the battle starts or after the wearer uses their Basic ATK, enables Ultimate or the DMG dealt by follow-up attack to ignore <span style="color: rgb(255, 200, 112)">20%</span>/<span style="color: #FFC870">24%</span><span style="color: oklab(0.853484 0.00982091 -0.0419067)">/</span><span style="color: #FFC870">28%</span><span style="color: oklab(0.853484 0.00982091 -0.0419067)">/</span><span style="color: #FFC870">32%</span><span style="color: oklab(0.853484 0.00982091 -0.0419067)">/</span><span style="color: rgb(255, 200, 112)">36% </span>of the target's DEF, lasting for 2 turn(s).</p>`,
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1f/Light_Cone_Yet_Hope_Is_Priceless_Artwork.png/revision/latest',
  },
  After_the_Charmony_Fall: {
    id: 2647,
    name: 'After the Charmony Fall',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4f/Light_Cone_After_the_Charmony_Fall_Icon.png/revision/latest',
    effect: `Quiescence<p>Increases the wearer's Break Effect by <span style="color: rgb(255, 200, 112)">28%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">49%</span>/<span style="color: rgb(255, 200, 112)">56%</span>. After the wearer uses Ultimate, increases SPD by <span style="color: rgb(255, 200, 112)">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: rgb(255, 200, 112)">16%</span>, lasting for 2 turn(s).</p>`,
    path: paths.Erudition,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 21, base_def: 18 },
      level80: { base_hp: 846, base_atk: 476, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8d/Light_Cone_After_the_Charmony_Fall_Artwork.png/revision/latest',
  },
  Eternal_Calculus: {
    id: 2648,
    name: 'Eternal Calculus',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/83/Light_Cone_Eternal_Calculus_Icon.png/revision/latest',
    effect: `Boundless Thought<p>Increases the wearer's ATK by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">11%</span>/<span style="color: #FFC870">12%</span>. After using an attack, for each enemy target hit, additionally increases ATK by <span style="color: #FFC870">4%</span>/<span style="color: #FFC870">5%</span>/<span style="color: #FFC870">6%</span>/<span style="color: #FFC870">7%</span>/<span style="color: #FFC870">8%</span>. This effect can stack 5 times and last until the next attack. If there are 3 or more enemy targets hit, this unit's SPD increases by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>, lasting for 1 turn(s).</p>`,
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/85/Light_Cone_Eternal_Calculus_Artwork.png/revision/latest',
  },
  Poised_to_Bloom: {
    id: 2954,
    name: 'Poised to Bloom',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/86/Light_Cone_Poised_to_Bloom_Icon.png/revision/latest',
    effect: `Lose Not, Forget Not<p>Increases the wearer's ATK by <span style="color: rgb(255, 200, 112)">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. <span style="color: rgba(255, 255, 255, 0.85)">Upon entering the battle, if there are two or more allies in the team who follow the same Path, these characters' CRIT DMG increases by </span><span style="color: rgb(255, 200, 112)">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. Abilities of the same type cannot stack.</p>`,
    path: paths.Harmony,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 19, base_def: 18 },
      level80: { base_hp: 952, base_atk: 423, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e0/Light_Cone_Poised_to_Bloom_Artwork.png/revision/latest',
  },
  Those_Many_Springs: {
    id: 2955,
    name: 'Those Many Springs',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7a/Light_Cone_Those_Many_Springs_Icon.png/revision/latest',
    effect: `Worldly Affairs Leave No Mark<p>Increases the wearer's Effect Hit Rate by <span style="color: rgb(255, 200, 112)">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>. After the wearer uses Basic ATK, Skill, or Ultimate to attack an enemy target, there is a 60% base chance to inflict "Unarmored" on the target. While in the Unarmored state, the enemy target receives <span style="color: rgb(255, 200, 112)">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span> increased DMG, lasting for 2 turn(s). If the target is under a DoT state inflicted by the wearer, there is a 60% base chance to upgrade the "Unarmored" state inflicted by the wearer to the "Cornered" state, which additionally increases the DMG the target enemy receives by <span style="color: rgb(255, 200, 112)">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">22%</span>, lasting for 2 turn(s). During this period, the wearer cannot inflict "Unarmored" on the target.</p>`,
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7d/Light_Cone_Those_Many_Springs_Artwork.png/revision/latest',
  },
  Dance_at_Sunset: {
    id: 2956,
    name: 'Dance at Sunset',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1a/Light_Cone_Dance_at_Sunset_Icon.png/revision/latest',
    effect: `Deeply Engrossed<p>Greatly increases the wearer's chance of getting attacked and increases CRIT DMG by <span style="color: rgb(255, 200, 112)">36%</span>/<span style="color: rgb(255, 200, 112)">42%</span>/<span style="color: rgb(255, 200, 112)">48%</span>/<span style="color: rgb(255, 200, 112)">54%</span>/<span style="color: rgb(255, 200, 112)">60%</span>. After the wearer uses Ultimate, receives 1 stack of Firedance, lasting for 2 turns and stacking up to 2 time(s). Each stack of Firedance increases the DMG dealt by the wearer's follow-up attack by <span style="color: rgb(255, 200, 112)">36%</span>/<span style="color: rgb(255, 200, 112)">42%</span>/<span style="color: rgb(255, 200, 112)">48%</span>/<span style="color: rgb(255, 200, 112)">54%</span>/<span style="color: rgb(255, 200, 112)">60</span>%.</p>`,
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/23/Light_Cone_Dance_at_Sunset_Artwork.png/revision/latest',
  },
  Shadowed_by_Night: {
    id: 3067,
    name: 'Shadowed by Night',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/60/Light_Cone_Shadowed_by_Night_Icon.png/revision/latest',
    effect: `Concealment<p>Increases the wearer's Break Effect by <span style="color: rgb(255, 200, 112)">28%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">49%</span>/<span style="color: #FFC870">56%</span>. When entering battle or after dealing Break DMG, increases SPD by <span style="color: rgb(255, 200, 112)">8%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">11%</span>/<span style="color: #FFC870">12%</span>, lasting for 2 turn(s). This effect can only trigger once per turn.</p>`,
    path: paths.Hunt,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 21, base_def: 18 },
      level80: { base_hp: 846, base_atk: 476, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/6d/Light_Cone_Shadowed_by_Night_Artwork.png/revision/latest',
  },
  Scent_Alone_Stays_True: {
    id: 3068,
    name: 'Scent Alone Stays True',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b4/Light_Cone_Scent_Alone_Stays_True_Icon.png/revision/latest',
    effect: `Contentment<p>Increases the wearer's Break Effect by <span style="color: rgb(255, 200, 112)">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>. After the wearer uses Ultimate to attack enemy targets, inflicts the targets with the "Woefree" state, lasting for 2 turn(s). While in "Woefree," enemy targets take <span style="color: rgb(255, 200, 112)">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span> increased DMG. The effect of increasing DMG taken is additionally boosted by <span style="color: rgb(255, 200, 112)">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span> if the wearer's current Break Effect is 150% or higher.</p>`,
    path: paths.Abundance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 24 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b7/Light_Cone_Scent_Alone_Stays_True_Artwork.png/revision/latest',
  },
  I_Venture_Forth_to_Hunt: {
    id: 3069,
    name: 'I Venture Forth to Hunt',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5c/Light_Cone_I_Venture_Forth_to_Hunt_Icon.png/revision/latest',
    effect: `Intimidation<p>Increase the wearer's CRIT Rate by <span style="color: rgb(255, 200, 112)">15%</span>/<span style="color: #FFC870">17.5%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">22.5%</span>/<span style="color: #FFC870">25%</span>. When the wearer launches a follow-up attack, gains 1 stack of "Luminflux," stack up to 2 time(s). Each stack of "Luminflux" enables the Ultimate DMG dealt by the wearer to ignore <span style="color: rgb(255, 200, 112)">27%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">33%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">39%</span> of the target's DEF. When the wearer's turn ends, remove 1 stack of "Luminflux."</p>`,
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 28, base_def: 21 },
      level80: { base_hp: 952, base_atk: 635, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b4/Light_Cone_I_Venture_Forth_to_Hunt_Artwork.png/revision/latest',
  },
  Ninja_Record_Sound_Hunt: {
    id: 3167,
    name: 'Ninja Record: Sound Hunt',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/88/Light_Cone_Ninja_Record_Sound_Hunt_Icon.png/revision/latest',
    effect: `Curtains Up!<p>Increases the wearer's Max HP by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. When losing or restoring this unit's HP, increases CRIT DMG by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">22.5%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">31.5%</span>/<span style="color: #FFC870">36%</span>, lasting for 2 turn(s). This effect can only trigger once per turn.</p>`,
    path: paths.Destruction,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 21, base_def: 12 },
      level80: { base_hp: 1058, base_atk: 476, base_def: 264 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a6/Light_Cone_Ninja_Record_Sound_Hunt_Artwork.png/revision/latest',
  },
  Dreams_Montage: {
    id: 3168,
    name: "Dream's Montage",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4d/Light_Cone_Dream%27s_Montage_Icon.png/revision/latest',
    effect: `Academy-Style Edit<p>Increases the wearer's SPD by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">11%</span>/<span style="color: #FFC870">12%</span>. After attacking enemy targets that are Weakness Broken, regenerates <span style="color: #FFC870">3</span>/<span style="color: #FFC870">3.5</span>/<span style="color: #FFC870">4</span>/<span style="color: #FFC870">4.5</span>/<span style="color: #FFC870">5 </span>Energy. This effect can trigger up to 2 time(s) per turn.</p>`,
    path: paths.Abundance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 19, base_def: 18 },
      level80: { base_hp: 952, base_atk: 423, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e1/Light_Cone_Dream%27s_Montage_Artwork.png/revision/latest',
  },
  Ninjutsu_Inscription_Dazzling_Evilbreaker: {
    id: 3169,
    name: 'Ninjutsu Inscription: Dazzling Evilbreaker',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3a/Light_Cone_Ninjutsu_Inscription_Dazzling_Evilbreaker_Icon.png/revision/latest',
    effect:
      'Exorcism<p>Increases the wearer\'s Break Effect by <span style="color: rgb(255, 200, 112)">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100% </span>When entering battle, immediately regenerates <span style="color: rgb(255, 200, 112)">30.0/</span><span style="color: #FFC870">32.5</span>/<span style="color: #FFC870">35</span>/<span style="color: #FFC870">37.5</span>/<span style="color: #FFC870">40 </span>Energy. After the wearer uses Ultimate, obtain "Raiton." After using 2 Basic ATKs, advances the wearer\'s action by <span style="color: rgb(255, 200, 112)">50%</span>/<span style="color: #FFC870">55%</span>/<span style="color: #FFC870">60%</span>/<span style="color: #FFC870">65%</span>/<span style="color: #FFC870">70%</span> and removes "Raiton." After the wearer uses Ultimate, resets "Raiton."</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 26,
        base_def: 24,
      },
      level80: {
        base_hp: 952,
        base_atk: 582,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/70/Light_Cone_Ninjutsu_Inscription_Dazzling_Evilbreaker_Artwork.png/revision/latest',
  },
  A_Grounded_Ascent: {
    id: 3288,
    name: 'A Grounded Ascent',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/30/Light_Cone_A_Grounded_Ascent_Icon.png/revision/latest',
    effect:
      'Departing Anew<p>After the wearer uses Skill or Ultimate on one ally character, the wearer regenerates <span style="color: rgb(255, 200, 112)">6</span>/<span style="color: rgb(255, 200, 112)">6.5</span>/<span style="color: rgb(255, 200, 112)">7</span>/<span style="color: rgb(255, 200, 112)">7.5</span>/<span style="color: rgb(255, 200, 112)">8</span> Energy and the ability\'s target receives 1 stack of "Hymn" for 3 turn(s), stacking up to 3 time(s).</p><p>Each stack of "Hymn" increases its holder\'s DMG dealt by <span style="color: rgb(255, 200, 112)">15%</span>/<span style="color: rgb(255, 200, 112)">17%</span>/<span style="color: rgb(255, 200, 112)">19%</span>/<span style="color: rgb(255, 200, 112)">21%</span>/<span style="color: rgb(255, 200, 112)">24%</span>.</p><p>After every 2 instance(s) of Skill or Ultimate the wearer uses on one ally character, recovers 1 Skill Point.</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 21,
        base_def: 24,
      },
      level80: {
        base_hp: 1164,
        base_atk: 476,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0f/Light_Cone_A_Grounded_Ascent_Artwork.png/revision/latest',
  },
  Long_Road_Leads_Home: {
    id: 3292,
    name: 'Long Road Leads Home',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2e/Light_Cone_Long_Road_Leads_Home_Icon.png/revision/latest',
    effect:
      'Rebirth<p>Increases the wearer\'s Break Effect by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>. When an enemy target\'s Weakness gets broken, there is a 100% base chance to inflict the "Charring" state on it, which increases its Break DMG taken by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span>, lasting for 2 turn(s). This effect can stack 2 time(s).</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 30,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 661,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/47/Light_Cone_Long_Road_Leads_Home_Artwork.png/revision/latest',
  },
  Sweat_Now_Cry_Less: {
    id: 3327,
    name: 'Sweat Now, Cry Less',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cf/Light_Cone_Sweat_Now%2C_Cry_Less_Icon.png/revision/latest',
    effect:
      'Come Train!<p>Increases the wearer\'s CRIT Rate by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>. When the wearer\'s memosprite is on the field, increases the wearer and their memosprite\'s DMG dealt by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">33%</span>/<span style="color: #FFC870">36%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 24,
        base_def: 9,
      },
      level80: {
        base_hp: 1058,
        base_atk: 529,
        base_def: 198,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/da/Light_Cone_Sweat_Now%2C_Cry_Less_Artwork.png/revision/latest',
  },
  Geniuses_Greetings: {
    id: 3328,
    name: "Geniuses' Greetings ",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/11/Light_Cone_Geniuses%27_Greetings_Icon.png/revision/latest',
    effect:
      'Congratulations<p>Increases the wearer\'s ATK by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. After the wearer uses their Ultimate, additionally increases the wearer and their memosprite\'s Basic ATK DMG dealt by <span style="color: #FFC870">20%</span>/<span style="color: #FFC870">25%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">40%</span> for 3 turn(s).</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e6/Light_Cone_Geniuses%27_Greetings_Artwork.png/revision/latest',
  },
  Victory_In_a_Blink: {
    id: 3329,
    name: 'Victory In a Blink',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3d/Light_Cone_Victory_In_a_Blink_Icon.png/revision/latest',
    effect:
      'Final Hit<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. When the wearer\'s memosprite uses an ability on any ally target, increases all ally targets\' DMG dealt by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>, lasting for 3 turn(s).</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/95/Light_Cone_Victory_In_a_Blink_Artwork.png/revision/latest',
  },
  Time_Woven_Into_Gold: {
    id: 3330,
    name: 'Time Woven Into Gold',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/07/Light_Cone_Time_Woven_Into_Gold_Icon.png/revision/latest',
    effect:
      'Establishment<p>Increases the wearer\'s base SPD by <span style="color: #FFC870">12</span>/<span style="color: #FFC870">14</span>/<span style="color: #FFC870">16</span>/<span style="color: #FFC870">18</span>/<span style="color: #FFC870">20</span>. After the wearer and the wearer\'s memosprite attacks, the wearer gains 1 stack of "Brocade." Each stack of "Brocade" increases the wearer\'s and their memosprite\'s CRIT DMG by <span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10.5%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">13.5%</span>/<span style="color: #FFC870">15%</span>, stacking up to 6 time(s). When reaching maximum stacks, each "Brocade" stack additionally increases Basic ATK DMG dealt by <span style="color: rgb(255, 200, 112)">9%</span>/<span style="color: rgb(255, 200, 112)">10.5%</span>/<span style="color: rgb(255, 200, 112)">12%</span>/<span style="color: rgb(255, 200, 112)">13.5%</span>/<span style="color: rgb(255, 200, 112)">15%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 28,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 635,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d9/Light_Cone_Time_Woven_Into_Gold_Artwork.png/revision/latest',
  },
  Into_the_Unreachable_Veil: {
    id: 3331,
    name: 'Into the Unreachable Veil ',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4e/Light_Cone_Into_the_Unreachable_Veil_Icon.png/revision/latest',
    effect:
      'Mind Game<p>Increases the wearer\'s CRIT Rate by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>. When the wearer uses their Ultimate, increases DMG dealt by the wearer\'s Skill and Ultimate by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>, lasting for 3 turn(s). After the wearer uses their Ultimate, if this Ultimate consumed 140 or more Energy, recovers 1 Skill Point.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 28,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 635,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/34/Light_Cone_Into_the_Unreachable_Veil_Artwork.png/revision/latest',
  },
  Reminiscence: {
    id: 3351,
    name: 'Reminiscence',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ea/Light_Cone_Reminiscence_Icon.png/revision/latest',
    effect:
      'Going to Sleep<p>When memosprite\'s turn starts, the wearer and the memosprite each gain 1 stack of "Commemoration." Each stack increases DMG dealt by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870}>10%</span>/<span style="color: #FFC870">11%</span>/<span style="color: #FFC870">12%</span>, stacking up to 4 time(s). "Commemoration" is removed from the wearer and the memosprite when the memosprite disappears.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 28,
        base_atk: 19,
        base_def: 12,
      },
      level80: {
        base_hp: 635,
        base_atk: 423,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8e/Light_Cone_Reminiscence_Artwork.png/revision/latest',
  },
  Shadowburn: {
    id: 3352,
    name: 'Shadowburn',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/84/Light_Cone_Shadowburn_Icon.png/revision/latest',
    effect:
      'Beautify<p>When the wearer summons memosprite for the first time in battle, recovers 1 Skill Point(s) and regenerates <span style="color: #FFC870">12</span>/<span style="color: #FFC870">14</span>/<span style="color: #FFC870">16</span>/<span style="color: #FFC870">18</span>/<span style="color: #FFC870">20 </span>Energy for this unit.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 14,
        base_def: 12,
      },
      level80: {
        base_hp: 846,
        base_atk: 317,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cd/Light_Cone_Shadowburn_Artwork.png/revision/latest',
  },
  Memory_s_Curtain_Never_Falls: {
    id: 3574,
    name: "Memory's Curtain Never Falls",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2e/Light_Cone_Memory%27s_Curtain_Never_Falls_Icon.png/revision/latest',
    effect:
      'Reception<p>Increases the wearer\'s SPD by <span style="color: #FFC870">6%</span>/<span style="color: #FFC870">7.5%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10.5%</span>/<span style="color: #FFC870">12%</span>. After the wearer uses Skill, increases the DMG dealt by all allies by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>, lasting for 3 turn(s).</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 24,
        base_def: 18,
      },
      level80: {
        base_hp: 1058,
        base_atk: 529,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8b/Light_Cone_Memory%27s_Curtain_Never_Falls_Artwork.png/revision/latest',
  },
  Flame_of_Blood__Blaze_My_Path: {
    id: 3575,
    name: 'Flame of Blood, Blaze My Path',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/74/Light_Cone_Flame_of_Blood%2C_Blaze_My_Path_Icon.png/revision/latest',
    effect:
      'Vista<p>Increases the wearer\'s Max HP by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span> and Incoming Healing by <span style="color: #FFC870">20%</span>/<span style="color: #FFC870">25%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">40%</span>. When using Skill or Ultimate, consumes HP equal to <span style="color: #FFC870">6%</span>/<span style="color: #FFC870">6.5%</span>/<span style="color: #FFC870">7%</span>/<span style="color: #FFC870">7.5%</span>/<span style="color: #FFC870">8%</span> of the wearer\'s Max HP and increases the DMG dealt by this attack by <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">40%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">50%</span>. If this effect\'s consumed HP is greater than 500, the DMG additionally increases by <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">40%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">50%</span>.</p><p>If the current HP is not sufficient, this effect reduces the wearer\'s current HP down to 1.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 61,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 1375,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/80/Light_Cone_Flame_of_Blood%2C_Blaze_My_Path_Artwork.png/revision/latest',
  },
  If_Time_Were_a_Flower: {
    id: 3576,
    name: 'If Time Were a Flower',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/10/Light_Cone_If_Time_Were_a_Flower_Icon.png/revision/latest',
    effect:
      'Aspiration<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">36%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">48%</span>/<span style="color: #FFC870">54%</span>/<span style="color: #FFC870">60%</span>. After the wearer launches Follow-up ATK, additionally regenerates 12 Energy and gains "Presage," lasting for 2 turn(s). While the wearer has "Presage," all ally targets\' CRIT DMG increases by <span style="color: #FFC870">48%</span>/<span style="color: #FFC870">60%</span>/<span style="color: #FFC870">72%</span>/<span style="color: #FFC870">84%</span>/<span style="color: #FFC870">96%</span>. When entering battle, the wearer regenerates 21 Energy and gains "Presage," lasting for 2 turn(s). </p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 57,
        base_atk: 24,
        base_def: 18,
      },
      level80: {
        base_hp: 1270,
        base_atk: 529,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/49/Light_Cone_If_Time_Were_a_Flower_Artwork.png/revision/latest',
  },
  The_Great_Cosmic_Enterprise: {
    id: 3693,
    name: 'The Great Cosmic Enterprise',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/03/Light_Cone_The_Great_Cosmic_Enterprise_Icon.png/revision/latest',
    effect:
      'Mutual Benefit<p>Increases the wearer\'s ATK by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>. For every 1 different Weakness Type an enemy target has, increases the DMG dealt to it by the wearer by <span style="color: #FFC870">4%</span>/<span style="color: #FFC870">5%</span>/<span style="color: #FFC870">6%</span>/<span style="color: #FFC870">7%</span>/<span style="color: #FFC870">8%</span>. Up to a max of 7 Weakness Types can be taken into account for this effect.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bb/Light_Cone_The_Great_Cosmic_Enterprise_Artwork.png/revision/latest',
  },
  Life_Should_Be_Cast_to_Flames: {
    id: 3697,
    name: 'Life Should Be Cast to Flames',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/42/Light_Cone_Life_Should_Be_Cast_to_Flames_Icon.png/revision/latest',
    effect:
      'Smelt<p>When the wearer\'s turn starts, regenerates 10 Energy. If the enemy target has a Weakness implanted by the wearer, increases the wearer\'s DMG dealt to it by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>.</p><p>When an enemy target gets attacked by the wearer, the wearer decreases the target\'s DEF by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>, lasting for 2 turn(s). The same types of effects cannot stack.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 26,
        base_def: 24,
      },
      level80: {
        base_hp: 952,
        base_atk: 582,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9a/Light_Cone_Life_Should_Be_Cast_to_Flames_Artwork.png/revision/latest',
  },
  Make_Farewells_More_Beautiful: {
    id: 3698,
    name: 'Make Farewells More Beautiful',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5b/Light_Cone_Make_Farewells_More_Beautiful_Icon.png/revision/latest',
    effect:
      'Engrave<p>Increases the wearer\'s Max HP by <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">37.5%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">52.5%</span>/<span style="color: #FFC870">60%</span>. When the wearer or their memosprite loses HP during their own turn, the wearer gains "Death Flower." "Death Flower" allows the wearer and their memosprite to ignore <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">35%</span>/<span style="color: #FFC870">40%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">50%</span> of the target\'s DEF when dealing DMG, lasting for 2 turn(s).</p><p>When the wearer\'s memosprite disappears, advances the wearer\'s action by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. This effect can only trigger up to 1 time, and the trigger count resets every time the wearer uses Ultimate.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 57, base_atk: 24, base_def: 18 },
      level80: { base_hp: 1270, base_atk: 529, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9d/Light_Cone_Make_Farewells_More_Beautiful_Artwork.png/revision/latest',
  },
  Lies_Dance_on_the_Breeze: {
    id: 3774,
    name: 'Lies Dance on the Breeze',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cc/Light_Cone_Lies_Dance_on_the_Breeze_Icon.png/revision/latest',
    effect:
      'Deceit<p>Increases the wearer\'s SPD by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span>. After the wearer uses an attack, there is a 120% base chance to inflict the "Bamboozle" state on every enemy target. While under the "Bamboozle" state, enemy targets have their DEF decreased by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">22%</span>/<span style="color: #FFC870">24% </span>for 2 turn(s). If the wearer\'s SPD is higher than or equal to 170, there is a 120% base chance to inflict the "Theft" state on every enemy target. While under the "Theft" state, enemy targets have their DEF decreased by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">9%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">11%</span>/<span style="color: #FFC870">12%</span> for 2 turn(s). When "Bamboozle" or "Theft" is repeatedly inflicted, only the most recently inflicted instance takes effect.</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7b/Light_Cone_Lies_Dance_on_the_Breeze_Artwork.png/revision/latest',
  },
  Long_May_Rainbows_Adorn_the_Sky: {
    id: 3775,
    name: 'Long May Rainbows Adorn the Sky',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/31/Light_Cone_Long_May_Rainbows_Adorn_the_Sky_Icon.png/revision/latest',
    effect:
      'Tolerant<p>Increases the wearer\'s SPD by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span>. When the wearer uses Basic ATK, Skill, or Ultimate, consumes all allies\' HP equal to <span style="color: #FFC870">1%</span>/<span style="color: #FFC870">1.25%</span>/<span style="color: #FFC870">1.5%</span>/<span style="color: #FFC870">1.75%</span>/<span style="color: #FFC870">2%</span> of their current HP and additionally deals 1 instance of Additional DMG of the wearer\'s memosprite Type equal to <span style="color: #FFC870">250%</span>/<span style="color: #FFC870">312.5%</span>/<span style="color: #FFC870">375%</span>/<span style="color: #FFC870">437.5%</span>/<span style="color: #FFC870">500% </span>of the total consumed HP to the attacked target after the next attack launched by the wearer\'s memosprite. The total HP consumed is then reset. When the wearer\'s memosprite uses Memosprite Skill, increases the DMG taken by all enemies by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">22.5%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">31.5%</span>/<span style="color: #FFC870">36%</span> for 2 turn(s). The same types of effects cannot stack.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 52, base_atk: 21, base_def: 24 },
      level80: { base_hp: 1164, base_atk: 476, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d4/Light_Cone_Long_May_Rainbows_Adorn_the_Sky_Artwork.png/revision/latest',
  },
  Thus_Burns_the_Dawn: {
    id: 3887,
    name: 'Thus Burns the Dawn',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e4/Light_Cone_Thus_Burns_the_Dawn_Icon.png/revision/latest',
    effect:
      'Dispossession<p>The wearer\'s base SPD increases by <span style="color: #FFC870">12</span>/<span style="color: #FFC870">14</span>/<span style="color: #FFC870">16</span>/<span style="color: #FFC870">18</span>/<span style="color: #FFC870">20</span>. When dealing DMG, ignores <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">22.5%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">31.5%</span>/<span style="color: #FFC870">36%</span> of the target\'s DEF. After the wearer uses Ultimate, gains "Blazing Sun," which is removed at the start of the turn. While holding "Blazing Sun," increases the wearer\'s DMG dealt by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">78%</span>/<span style="color: #FFC870">96%</span>/<span style="color: #FFC870">114%</span>/<span style="color: #FFC870">132%</span>.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 31, base_def: 18 },
      level80: { base_hp: 952, base_atk: 687, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/60/Light_Cone_Thus_Burns_the_Dawn_Artwork.png/revision/latest',
  },
  The_Storys_Next_Page: {
    id: 3888,
    name: "The Story's Next Page",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e6/Light_Cone_The_Story%27s_Next_Page_Icon.png/revision/latest',
    effect:
      'Written Down\n<p>ncreases the wearer\'s Max HP by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. After the wearer\'s memosprite attacks, the Outgoing Healing of the wearer and their memosprite increases by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>, lasting for 1 turn(s).</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 16, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 370, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/71/Light_Cone_The_Story%27s_Next_Page_Artwork.png/revision/latest',
  },
  Journey_Forever_Peaceful: {
    id: 3889,
    name: 'Journey, Forever Peaceful',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ee/Light_Cone_Journey%2C_Forever_Peaceful_Icon.png/revision/latest',
    effect:
      'Sweet Dream<p>Increases the wearer\'s provided Shield Effect by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. When an ally target has a Shield, the DMG dealt increases by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>.</p>',
    path: paths.Preservation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 16, base_def: 24 },
      level80: { base_hp: 1058, base_atk: 370, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/58/Light_Cone_Journey%2C_Forever_Peaceful_Artwork.png/revision/latest',
  },
  Unto_Tomorrows_Morrow: {
    id: 3890,
    name: "Unto Tomorrow's Morrow",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/cd/Light_Cone_Unto_Tomorrow%27s_Morrow_Icon.png/revision/latest',
    effect:
      'Farewell<p>Increases the wearer\'s Outgoing Healing by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. When an ally target\'s current HP percentage is greater than or equal to 50%, increases the DMG dealt by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>.</p>',
    path: paths.Abundance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 21, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 476, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/89/Light_Cone_Unto_Tomorrow%27s_Morrow_Artwork.png/revision/latest',
  },
  In_Pursuit_of_the_Wind: {
    id: 3891,
    name: 'In Pursuit of the Wind',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a9/Light_Cone_In_Pursuit_of_the_Wind_Icon.png/revision/latest',
    effect:
      'Flustered<p>After entering combat, increases all allies\' Break DMG dealt by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">22%</span>/<span style="color: #FFC870">24%</span>. Abilities of the same type cannot stack</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 21, base_def: 18 },
      level80: { base_hp: 1058, base_atk: 476, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/37/Light_Cone_In_Pursuit_of_the_Wind_Artwork.png/revision/latest',
  },
  The_Flower_Remembers: {
    id: 3892,
    name: 'The Flower Remembers',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d7/Light_Cone_The_Flower_Remembers_Icon.png/revision/latest',
    effect:
      'Interdependence<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40%</span>. The CRIT DMG dealt by the wearer\'s memosprite increases by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">48%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 15 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/eb/Light_Cone_The_Flower_Remembers_Artwork.png/revision/latest',
  },
  A_Trail_of_Bygone_Blood: {
    id: 3893,
    name: 'A Trail of Bygone Blood',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/ca/Light_Cone_A_Trail_of_Bygone_Blood_Icon.png/revision/latest',
    effect:
      'Massacre<p>Increases the wearer\'s CRIT Rate by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>. The Skill DMG and Ultimate DMG dealt by the wearer increase by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40%</span>.</p><p></p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 15 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/12/Light_Cone_A_Trail_of_Bygone_Blood_Artwork.png/revision/latest',
  },
  A_Dream_Scented_in_Wheat: {
    id: 3894,
    name: 'A Dream Scented in Wheat',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/73/Light_Cone_A_Dream_Scented_in_Wheat_Icon.png/revision/latest',
    effect:
      'Longing<p>Increases the wearer\'s CRIT Rate by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">20%</span>. The Ultimate DMG and Follow-up ATK DMG dealt by the wearer increase by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40%</span>.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 24, base_def: 18 },
      level80: { base_hp: 952, base_atk: 529, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f3/Light_Cone_A_Dream_Scented_in_Wheat_Artwork.png/revision/latest',
  },
  Holiday_Thermae_Escapade: {
    id: 3895,
    name: 'Holiday Thermae Escapade',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a7/Light_Cone_Holiday_Thermae_Escapade_Icon.png/revision/latest',
    effect:
      'Chill Out<p>Increases the wearer\'s DMG dealt by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. After the wearer attacks, there is a 100% base chance to inflict the attacked target with Vulnerability, increasing the DMG they receive by <span style="color: #FFC870">10%</span>/<span style="color: #FFC870">11.5%</span>/<span style="color: #FFC870">13%</span>/<span style="color: #FFC870">14.5%</span>/<span style="color: #FFC870">16%</span> for 2 turn(s). Effects of the same type cannot stack.</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 24, base_def: 15 },
      level80: { base_hp: 1058, base_atk: 529, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d8/Light_Cone_Holiday_Thermae_Escapade_Artwork.png/revision/latest',
  },
  See_You_at_the_End: {
    id: 3896,
    name: 'See You at the End',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/98/Light_Cone_See_You_at_the_End_Icon.png/revision/latest',
    effect:
      'Persistence<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40%</span>. The Skill DMG and Follow-up ATK DMG dealt by the wearer increase by <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">40%</span>.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 24, base_def: 18 },
      level80: { base_hp: 952, base_atk: 529, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/65/Light_Cone_See_You_at_the_End_Artwork.png/revision/latest',
  },
  A_Thankless_Coronation: {
    id: 3900,
    name: 'A Thankless Coronation',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4a/Light_Cone_A_Thankless_Coronation_Icon.png/revision/latest',
    effect:
      'King of Knights<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">36%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">54%</span>/<span style="color: #FFC870">63%</span>/<span style="color: #FFC870">72%</span>. When using Ultimate, increases the wearer\'s ATK by <span style="color: rgb(255, 200, 112)">40%</span>/<span style="color: rgb(255, 200, 112)">50%</span>/<span style="color: rgb(255, 200, 112)">60%</span>/<span style="color: rgb(255, 200, 112)">70%</span>/<span style="color: rgb(255, 200, 112)">80%</span>, and if the wearer\'s Max Energy is greater than or equal to 300, regenerates a fixed amount of Energy equal to 10% of the wearer\'s Max Energy and once again increases the wearer\'s ATK by <span style="color: #FFC870">40%</span>/<span style="color: #FFC870">50%</span>/<span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>, lasting for 2 turns.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8c/Light_Cone_A_Thankless_Coronation_Artwork.png/revision/latest',
  },
  The_Hell_Where_Ideals_Burn: {
    id: 3901,
    name: 'The Hell Where Ideals Burn',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/27/Light_Cone_The_Hell_Where_Ideals_Burn_Icon.png/revision/latest',
    effect:
      'Hrunting<p>Increases the wearer\'s CRIT Rate by<span style="color: #FFC870"> 16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. When entering combat, if the allies\' Skill Points limit is 6 or higher, increases the wearer\'s ATK by <span style="color: #FFC870">40%</span>/<span style="color: #FFC870">50%</span>/<span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>. After each use of the wearer\'s Skill, increases the wearer\'s ATK by <span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12.5%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">17.5%</span>/<span style="color: #FFC870">20%</span>, stacking up to 4 time(s).</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b7/Light_Cone_The_Hell_Where_Ideals_Burn_Artwork.png/revision/latest',
  },
  Why_Does_the_Ocean_Sing: {
    id: 3949,
    name: 'Why Does the Ocean Sing',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/01/Light_Cone_Why_Does_the_Ocean_Sing_Icon.png/revision/latest',
    effect:
      'Solo<p>Increases the wearer\'s Effect Hit Rate by <span style="color: #FFC870">40%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">50%</span>/<span style="color: #FFC870">55%</span>/<span style="color: #FFC870">60%</span>. When an enemy target gets inflicted with a debuff by the wearer, there is a 80% base chance for them to enter "Enthrallment," lasting for 3 turn(s). Effects of the same type cannot stack. While the target is in "Enthrallment," for every 1 debuff applied by the wearer on the target, increases the target\'s received DoT by <span style="color: #FFC870">5%</span>/<span style="color: #FFC870">6.25%</span>/<span style="color: #FFC870">7.5%</span>/<span style="color: #FFC870">8.75%</span>/<span style="color: #FFC870">10%</span>, stacking up to 6 time(s). When the target gets attacked by an ally, increases the attacker\'s SPD by <span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12.5%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">17.5%</span>/<span style="color: #FFC870">20%</span> for 3 turn(s). When the wearer gets knocked down, removes all "Enthrallment."</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 28, base_def: 21 },
      level80: { base_hp: 952, base_atk: 635, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e4/Light_Cone_Why_Does_the_Ocean_Sing_Artwork.png/revision/latest',
  },
  Epoch_Etched_in_Golden_Blood: {
    id: 3950,
    name: 'Epoch Etched in Golden Blood',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/6a/Light_Cone_Epoch_Etched_in_Golden_Blood_Icon.png/revision/latest',
    effect:
      'Conquer<p>Increases the wearer\'s ATK by <span style="color: #FFC870">64%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">96%</span>/<span style="color: #FFC870">112%</span>/<span style="color: #FFC870">128%</span>. After using Ultimate to attack, recovers 1 Skill Point(s). After the wearer uses their Skill on one ally character, increases the Skill DMG dealt by the target by <span style="color: #FFC870">54%</span>/<span style="color: #FFC870">67.5%</span>/<span style="color: #FFC870">81%</span>/<span style="color: #FFC870">94.5%</span>/<span style="color: #FFC870">108%</span> for 3 turn(s).</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 28, base_def: 21 },
      level80: { base_hp: 952, base_atk: 635, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/62/Light_Cone_Epoch_Etched_in_Golden_Blood_Artwork.png/revision/latest',
  },
  The_Forever_Victual: {
    id: 3951,
    name: 'The Forever Victual',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d1/Light_Cone_The_Forever_Victual_Icon.png/revision/latest',
    effect:
      'So good!<p>Increases the wearer\'s ATK by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">20%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">28%</span>/<span style="color: #FFC870">32%</span>. After the wearer uses Skill, increases ATK by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>, stacking up to 3 times.</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 21, base_def: 15 },
      level80: { base_hp: 952, base_atk: 476, base_def: 330 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/28/Light_Cone_The_Forever_Victual_Artwork.png/revision/latest',
  },
  To_Evernights_Stars: {
    id: 4005,
    name: "To Evernight's Stars",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/75/Light_Cone_To_Evernight%27s_Stars_Icon.png/revision/latest',
    effect:
      'Sleepless<p>Increases the wearer\'s Max HP by <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">37.5%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">52.5%</span>/<span style="color: #FFC870">60%</span>. When the wearer\'s memosprite uses an ability, the wearer gains "Noctis." While the wearer has "Noctis," all allies\' memosprites ignore <span style="color: #FFC870">20%</span>/<span style="color: #FFC870">22.5%</span>/<span style="color: #FFC870">25%</span>/<span style="color: #FFC870">27.5%</span>/<span style="color: #FFC870">30%</span> of the target\'s DEF when dealing DMG. Increases the DMG dealt by the wearer and their memosprite by <span style="color: #FFC870">30%</span>/<span style="color: #FFC870">37.5%</span>/<span style="color: #FFC870">45%</span>/<span style="color: #FFC870">52.5%</span>/<span style="color: #FFC870">60%</span>. When the wearer\'s memosprite disappears, the wearer recovers 8 Energy. Similar effects cannot stack.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 53, base_atk: 24, base_def: 21 },
      level80: { base_hp: 1164, base_atk: 529, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/b7/Light_Cone_To_Evernight%27s_Stars_Artwork.png/revision/latest',
  },
  Though_Worlds_Apart: {
    id: 4006,
    name: 'Though Worlds Apart',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8b/Light_Cone_Though_Worlds_Apart_Icon.png/revision/latest',
    effect:
      'New Scale<p>Increases the wearer\'s ATK by <span style="color: #FFC870">64%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">96%</span>/<span style="color: #FFC870">112%</span>/<span style="color: #FFC870">128%</span>. When the wearer uses Ultimate, restores HP equal to <span style="color: rgb(255, 200, 112)">10%</span>/<span style="color: rgb(255, 200, 112)">12.5%</span>/<span style="color: rgb(255, 200, 112)">15%</span>/<span style="color: rgb(255, 200, 112)">17.5%</span>/<span style="color: rgb(255, 200, 112)">20%</span> of the wearer\'s ATK for all allies, and additionally restores HP equal to <span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12.5%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">17.5%</span>/<span style="color: #FFC870">20%</span> of the wearer\'s ATK for the character with the lowest current HP, and grants "Redoubt" to all allies for 3 turn(s). Targets with "Redoubt" deal <span style="color: #FFC870">24%</span>/<span style="color: #FFC870">30%</span>/<span style="color: #FFC870">36%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">48%</span> increased DMG, which further increases by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span> if the targets have summons</p>',
    path: paths.Preservation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 48, base_atk: 26, base_def: 21 },
      level80: { base_hp: 1058, base_atk: 582, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/0c/Light_Cone_Though_Worlds_Apart_Artwork.png/revision/latest',
  },
  This_Love_Forever: {
    id: 4061,
    name: 'This Love, Forever',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/28/Light_Cone_This_Love%2C_Forever_Icon.png/revision/latest',
    effect:
      'A Promise<p>Increases the wearer\'s SPD by <span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>/<span style="color: #FFC870">27%</span>/<span style="color: #FFC870">30%</span>. When the wearer\'s memosprite uses Memosprite Skill on one ally, gains "Blank," which increases DMG taken by all enemies by <span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span>/<span style="color: #FFC870">18%</span>. When the wearer\'s memosprite uses Memosprite Skill on an enemy, gains "Verse," which increases CRIT DMG of all allies by <span style="color: #FFC870">16%</span>/<span style="color: #FFC870">19%</span>/<span style="color: #FFC870">22%</span>/<span style="color: #FFC870">25%</span>/<span style="color: #FFC870">28%</span>. When the wearer\'s memosprite has both "Blank" and "Verse," increases the effects of both "Blank" and "Verse" by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">65%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">75%</span>/<span style="color: #FFC870">80%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 57, base_atk: 21, base_def: 21 },
      level80: { base_hp: 1270, base_atk: 476, base_def: 463 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/5f/Light_Cone_This_Love%2C_Forever_Artwork.png/revision/latest',
  },
  Fly_Into_a_Pink_Tomorrow: {
    id: 4062,
    name: 'Fly Into a Pink Tomorrow',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c6/Light_Cone_Fly_Into_a_Pink_Tomorrow_Icon.png/revision/latest',
    effect:
      'Gaze<p>Increases the wearer\'s CRIT DMG by <span style="color: #FFC870">12%</span>/<span style="color: #FFC870">15%</span>/<span style="color: #FFC870">18%</span>/<span style="color: #FFC870">21%</span>/<span style="color: #FFC870">24%</span>. When equipped by Trailblazer (Remembrance), increases all ally targets\' DMG dealt by <span style="color: #FFC870">8%</span>/<span style="color: #FFC870">10%</span>/<span style="color: #FFC870">12%</span>/<span style="color: #FFC870">14%</span>/<span style="color: #FFC870">16%</span> and increases the DMG dealt by the Enhanced Basic ATK "Together, We Script Tomorrow!" by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">70%</span>/<span style="color: #FFC870">80%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">100%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 21, base_def: 18 },
      level80: { base_hp: 846, base_atk: 476, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/3d/Light_Cone_Fly_Into_a_Pink_Tomorrow_Artwork.png/revision/latest',
  },
  Never_Forget_Her_Flame: {
    id: 4717,
    name: 'Never Forget Her Flame',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/ec/Light_Cone_Never_Forget_Her_Flame_Icon.png/revision/latest',
    effect:
      'Immolation<p>Increases the wearer\'s Break Effect by <span style="color: #FFC870">60%</span>/<span style="color: #FFC870">75%</span>/<span style="color: #FFC870">90%</span>/<span style="color: #FFC870">105%</span>/<span style="color: #FFC870">120%</span>. When entering combat, increases Break DMG dealt by the wearer and another teammate who triggered combat by <span style="color: #FFC870">32%</span>/<span style="color: #FFC870">42%</span>/<span style="color: #FFC870">52%</span>/<span style="color: #FFC870">62%</span>/<span style="color: #FFC870">72%</span>. If there is no teammate who triggered combat, applies this effect to the wearer and the teammate with the highest Break Effect. Effects of the same type cannot be stacked. When the wearer applies Weakness to an enemy target, recovers 1 Skill Point. This effect can only trigger once. And resets this trigger count when using Ultimate.</p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 53,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 1164,
        base_atk: 463,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e0/Light_Cone_Never_Forget_Her_Flame_Artwork.png/revision/latest',
  },
  Lingering_Tear: {
    id: 4774,
    name: 'Lingering Tear',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c3/Light_Cone_Lingering_Tear_Icon.png/revision/latest',
    effect:
      'Mourning<p>When the Punchline held is 10 or more, the wearer\'s CRIT DMG increases by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">25%</span>/<span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">35%</span>/<span style="color: rgba(255,199,112,1)">40%</span>.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 14,
        base_def: 12,
      },
      level80: {
        base_hp: 846,
        base_atk: 317,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/78/Light_Cone_Lingering_Tear_Artwork.png/revision/latest',
  },
  Sneering: {
    id: 4775,
    name: 'Sneering',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/52/Light_Cone_Sneering_Icon.png/revision/latest',
    effect:
      'Indulgence<p>When Aha Instant is activated, the wearer\'s Elation increases by <span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>, lasting until Aha Instant ends.</p><p></p>',
    path: paths.Elation,
    rarity: lightConeRarities.Three_Star,
    stats: {
      level1: {
        base_hp: 33,
        base_atk: 16,
        base_def: 12,
      },
      level80: {
        base_hp: 740,
        base_atk: 370,
        base_def: 264,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/20/Light_Cone_Sneering_Artwork.png/revision/latest',
  },
  Todays_Good_Luck: {
    id: 4776,
    name: "Today's Good Luck",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/ba/Light_Cone_Today%27s_Good_Luck_Icon.png/revision/latest',
    effect:
      'Decision<p>Increases the wearer\'s CRIT Rate by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>. When the wearer uses an Elation Skill, increases Elation by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>, stacking up to 2 times.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 24,
        base_def: 18,
      },
      level80: {
        base_hp: 952,
        base_atk: 529,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/4a/Light_Cone_Today%27s_Good_Luck_Artwork.png/revision/latest',
  },
  Mushy_Shroomys_Adventures: {
    id: 4777,
    name: "Mushy Shroomy's Adventures",
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c0/Light_Cone_Mushy_Shroomy%27s_Adventures_Icon.png/revision/latest',
    effect:
      'Rumble<p>Increases the wearer\'s Elation by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>. When the wearer uses an Elation Skill, increases Elation DMG taken by all enemies by <span style="color: rgba(255,199,112,1)">6%</span>/<span style="color: rgba(255,199,112,1)">7%</span>/<span style="color: rgba(255,199,112,1)">8%</span>/<span style="color: rgba(255,199,112,1)">9%</span>/<span style="color: rgba(255,199,112,1)">10%</span> for 2 turn(s).</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/4/47/Light_Cone_Mushy_Shroomy%27s_Adventures_Artwork.png/revision/latest',
  },
  Dazzled_by_a_Flowery_World: {
    id: 4778,
    name: 'Dazzled by a Flowery World',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/0/02/Light_Cone_Dazzled_by_a_Flowery_World_Icon.png/revision/latest',
    effect:
      'Center of Attention<p>Increases the wearer\'s CRIT DMG by <span style="color: rgba(255,199,112,1)">48%</span>/<span style="color: rgba(255,199,112,1)">56%</span>/<span style="color: rgba(255,199,112,1)">65%</span>/<span style="color: rgba(255,199,112,1)">72%</span>/<span style="color: rgba(255,199,112,1)">80%</span>. While the wearer is on the field, for every 1 Elation character in the team, increases the Skill Point upper limit by 1, up to a max increase of 3. For every 1 Skill Point the wearer consumes, enables the Elation DMG dealt by this unit to ignore <span style="color: rgba(255,199,112,1)">5%</span>/<span style="color: rgba(255,199,112,1)">6%</span>/<span style="color: rgba(255,199,112,1)">7%</span>/<span style="color: rgba(255,199,112,1)">8%</span>/<span style="color: rgba(255,199,112,1)">9%</span> of enemy targets\' DEF, stacking up to 4 times. If 4 or more Skill Points are consumed in the same turn, the wearer gains "Stream Promo," which increases all allies\' Elation by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>/<span style="color: rgba(255,199,112,1)">36%</span>. Light Cone effects of the same type cannot stack.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 26,
        base_def: 21,
      },
      level80: {
        base_hp: 1058,
        base_atk: 582,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/ab/Light_Cone_Dazzled_by_a_Flowery_World_Artwork.png/revision/latest',
  },
  When_She_Decided_to_See: {
    id: 4779,
    name: 'When She Decided to See',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/68/Light_Cone_When_She_Decided_to_See_Icon.png/revision/latest',
    effect:
      'Game Changer<p>Increases the wearer\'s SPD by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. When the wearer enters combat or uses Ultimate on an ally target, the wearer gains "Great Fortune" for 3 turn(s). While the wearer holds "Great Fortune," all allies\' CRIT Rate increases by <span style="color: rgba(255,199,112,1)">10%</span>/<span style="color: rgba(255,199,112,1)">11%</span>/<span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">13%</span>/<span style="color: rgba(255,199,112,1)">14%</span>, CRIT DMG increases by <span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">37.5%</span>/<span style="color: rgba(255,199,112,1)">45%</span>/<span style="color: rgba(255,199,112,1)">52.5%</span>/<span style="color: rgba(255,199,112,1)">60%</span>, and the wearer\'s Energy Regeneration Rate increases by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%/20%</span>.</p><p>At the start of each wave, the wearer regenerates a fixed amount of 15 Energy.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 24,
        base_def: 24,
      },
      level80: {
        base_hp: 1058,
        base_atk: 529,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/88/Light_Cone_When_She_Decided_to_See_Artwork.png/revision/latest',
  },
  The_Finale_of_a_Lie: {
    id: 5007,
    name: 'The Finale of a Lie',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/23/Light_Cone_The_Finale_of_a_Lie_Icon.png/revision/latest',
    effect:
      'Subsume<p>Increases the wearer\'s CRIT Rate by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. At the start of battle or for every 4 instance(s) of Follow-Up ATK the wearer uses, the wearer gains "Umbra Devourer." While holding "Umbra Devourer," the wearer ignores <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">22.5%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">31.5%</span>/<span style="color: rgba(255,199,112,1)">36%</span> of the target\'s DEF and increases the wearer\'s Follow-Up ATK DMG by <span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">22.5%</span>/<span style="color: rgba(255,199,112,1)">25%</span>/<span style="color: rgba(255,199,112,1)">27.5%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. Effects of the same type cannot stack.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 38, base_atk: 28, base_def: 24 },
      level80: { base_hp: 846, base_atk: 635, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/55/Light_Cone_The_Finale_of_a_Lie_Artwork.png/revision/latest',
  },
  Elation_Brimming_With_Blessings: {
    id: 5008,
    name: 'Elation Brimming With Blessings',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/51/Light_Cone_Elation_Brimming_With_Blessings_Icon.png/revision/latest',
    effect:
      'Opening<p>Increases the wearer\'s ATK by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">25%</span>/<span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">35%</span>/<span style="color: rgba(255,199,112,1)">40%</span>. After the wearer uses Skill or Ultimate on one ally character, increases the target\'s Elation stat by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span> for 2 turn(s).</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 24,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 529,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/25/Light_Cone_Elation_Brimming_With_Blessings_Artwork.png/revision/latest',
  },
  Welcome_to_the_Cosmic_City: {
    id: 5218,
    name: 'Welcome to the Cosmic City',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f1/Light_Cone_Welcome_to_the_Cosmic_City_Icon.png/revision/latest',
    effect:
      'Guaranteed Victory<p>Increases the wearer\'s SPD by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. The Elation DMG dealt ignores <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>/<span style="color: rgba(255,199,112,1)">36%</span> of the target\'s DEF. When the wearer uses Ultimate on themselves, gains <span style="color: rgba(255,199,112,1)">20</span>/<span style="color: rgba(255,199,112,1)">25</span>/<span style="color: rgba(255,199,112,1)">30</span>/<span style="color: rgba(255,199,112,1)">35</span>/<span style="color: rgba(255,199,112,1)">40</span> point(s) of "Punchline." This effect can be triggered up to 1 time. And resets this trigger count after using Basic ATK 3 time(s).</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 21,
        base_def: 24,
      },
      level80: {
        base_hp: 1164,
        base_atk: 476,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/96/Light_Cone_Welcome_to_the_Cosmic_City_Artwork.png/revision/latest',
  },
  Until_The_Flowers_Bloom_Again: {
    id: 5219,
    name: 'Until the Flowers Bloom Again',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/38/Light_Cone_Until_the_Flowers_Bloom_Again_Icon.png/revision/latest',
    effect:
      'Daydream<p>Increases the wearer\'s CRIT DMG by <span style="color: rgb(255, 199, 112)">60%</span>/<span style="color: rgb(255, 199, 112)">75%</span>/<span style="color: rgb(255, 199, 112)">90%</span>/<span style="color: rgb(255, 199, 112)">105%</span>/<span style="color: rgb(255, 199, 112)">120%</span> and Energy Regeneration Rate by <span style="color: rgb(255, 199, 112)">10%</span>/<span style="color: rgb(255, 199, 112)">11.5%</span>/<span style="color: rgba(255,199,112,1)">13%</span>/<span style="color: rgb(255, 199, 112)">14.5%</span>/<span style="color: rgb(255, 199, 112)">16%</span>. When the wearer\'s Max Energy is greater than 120, for every 10 points of Max Energy that exceeds this amount, further increases Energy Regeneration Rate by 0.3%. Up to a maximum of 360 points of excess Max Energy can be taken into account. When the wearer uses Elation Skill, increases the DMG received by all enemies by <span style="color: rgb(255, 199, 112)">15%</span>/<span style="color: rgb(255, 199, 112)">18.75%</span>/<span style="color: rgb(255, 199, 112)">22.5%</span>/<span style="color: rgb(255, 199, 112)">26.25%</span>/<span style="color: rgb(255, 199, 112)">30% </span>for 2 turn(s). Effects of the same type cannot stack.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 28,
        base_def: 21,
      },
      level80: {
        base_hp: 953,
        base_atk: 635,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2d/Light_Cone_Until_the_Flowers_Bloom_Again_Artwork.png/revision/latest',
  },
  Tomorrow_Together: {
    id: 5220,
    name: 'Tomorrow, Together',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/a3/Light_Cone_Tomorrow%2C_Together_Icon.png/revision/latest',
    effect:
      'Companion<p>Increases the wearer\'s CRIT DMG by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>. After the wearer uses their Ultimate, increases all allies\' Elation by <span style="color: rgba(255,199,112,1)">8%</span>/<span style="color: rgba(255,199,112,1)">9%</span>/<span style="color: rgba(255,199,112,1)">10%</span>/<span style="color: rgba(255,199,112,1)">11%</span>/<span style="color: rgba(255,199,112,1)">12%</span>, lasting for 1 turn(s).</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 21,
        base_def: 15,
      },
      level80: {
        base_hp: 952,
        base_atk: 476,
        base_def: 330,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1e/Light_Cone_Tomorrow%2C_Together_Artwork.png/revision/latest',
  },
  Reforged_in_Hellfire: {
    id: 5340,
    name: 'Reforged in Hellfire',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/f/f6/Light_Cone_Reforged_in_Hellfire_Icon.png/revision/latest',
    effect:
      'Tempering<p><span style="color: rgba(178,173,173,1)">Increases the wearer\'s Max HP by </span><span style="color: rgba(255,199,112,1)">30%</span><span style="color: rgba(178,173,173,1)">/</span><span style="color: rgba(255,199,112,1)">37.5%</span><span style="color: rgba(178,173,173,1)">/</span><span style="color: rgba(255,199,112,1)">45%</span><span style="color: rgba(178,173,173,1)">/</span><span style="color: rgba(255,199,112,1)">52.5%</span><span style="color: rgba(178,173,173,1)">/</span><span style="color: rgba(255,199,112,1)">60%</span><span style="color: rgba(178,173,173,1)">. At the start of the wearer\'s turn, they regenerate a fixed amount of 20 Energy. This effect can trigger 1 time each wave. After the wearer uses a Skill Attack, inflicts the target with the "Purgatory" state, lasting for 2 turn(s). While in the "Purgatory" state, CRIT DMG taken by the target increases by </span><span style="color: rgb(255, 199, 112)">30%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">37.5%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">45%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">52.5%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">60%</span><span style="color: rgba(178,173,173,1)">, and CRIT DMG taken from the wearer additionally increases by </span><span style="color: rgb(255, 199, 112)">30%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">37.5%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">45%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">52.5%</span><span style="color: rgb(178, 173, 173)">/</span><span style="color: rgb(255, 199, 112)">60%</span><span style="color: rgba(178,173,173,1)">.</span></p>',
    path: paths.Nihility,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 62,
        base_atk: 19,
        base_def: 21,
      },
      level80: {
        base_hp: 1375,
        base_atk: 423,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c9/Light_Cone_Reforged_in_Hellfire_Artwork.png/revision/latest',
  },
  A_Star_That_Lights_the_Night: {
    id: 6574,
    name: 'A Star That Lights the Night',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/18/Light_Cone_A_Star_That_Lights_the_Night_Icon.png/revision/latest',
    effect:
      'First Wish<p>The wearer ignores <span style="color: rgb(255, 199, 112)">32%</span>/<span style="color: rgb(255, 199, 112)">36%</span>/<span style="color: rgb(255, 199, 112)">40%</span>/<span style="color: rgb(255, 199, 112)">44%</span>/<span style="color: rgb(255, 199, 112)">48%</span> of the target\'s DEF when dealing DMG. When the wearer uses Assist Skill, they regenerate 6 Energy and gain "Sail," lasting for 2 turns and stacking up to 3 time(s). Each stack of "Sail" increases Assist Skill DMG by <span style="color: rgb(255, 199, 112)">20%</span>/<span style="color: rgb(255, 199, 112)">25%</span>/<span style="color: rgb(255, 199, 112)">30%</span>/<span style="color: rgb(255, 199, 112)">35%</span>/<span style="color: rgb(255, 199, 112)">40%</span>. When "Sail" reaches 3 stacks, each stack of "Sail" increases Ultimate DMG by <span style="color: rgb(255, 199, 112)">20%</span>/<span style="color: rgb(255, 199, 112)">25%</span>/<span style="color: rgb(255, 199, 112)">30%</span>/<span style="color: rgb(255, 199, 112)">35%</span>/<span style="color: rgb(255, 199, 112)">40%</span>.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 28,
        base_def: 24,
      },
      level80: {
        base_hp: 846,
        base_atk: 635,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2d/Light_Cone_A_Star_That_Lights_the_Night_Artwork.png/revision/latest',
  },
  Flickering_Stars: {
    id: 6575,
    name: 'Flickering Stars',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/68/Light_Cone_Flickering_Stars_Icon.png/revision/latest',
    effect:
      'Sprout<p>Increases the wearer\'s CRIT Rate by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. When any ally character consumes a total of 4 or more Skill Points in a single turn, the wearer gains "Radiant Crown," lasting for 3 turn(s). While the wearer holds "Radiant Crown," all allies\' DMG dealt ignores <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>/<span style="color: rgba(255,199,112,1)">36%</span> of the target\'s DEF, and the Skill DMG dealt by the wearer increases by <span style="color: rgba(255,199,112,1)">72%</span>/<span style="color: rgba(255,199,112,1)">84%</span>/<span style="color: rgba(255,199,112,1)">96%</span>/<span style="color: rgba(255,199,112,1)">108%</span>/<span style="color: rgba(255,199,112,1)">120%</span>. Effects of the same type cannot stack.</p>',
    path: paths.Erudition,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 28,
        base_def: 24,
      },
      level80: {
        base_hp: 846,
        base_atk: 635,
        base_def: 529,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/1/1c/Light_Cone_Flickering_Stars_Artwork.png/revision/latest',
  },
  I_Am_As_You_Behold: {
    id: 6576,
    name: 'I Am As You Behold',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/79/Light_Cone_I_Am_As_You_Behold_Icon.png/revision/latest',
    effect:
      'At Will<p>Increases the wearer\'s ATK by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span> and Energy Regeneration Rate by <span style="color: rgba(255,199,112,1)">10%</span>/<span style="color: rgba(255,199,112,1)">12.5%</span>/<span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">17.5%</span>/<span style="color: rgba(255,199,112,1)">20%</span>. When the wearer uses Ultimate, for every 1 Energy consumed, increases the Ultimate DMG dealt this time by <span style="color: rgba(255,199,112,1)">0.2%</span>/<span style="color: rgba(255,199,112,1)">0.25%</span>/<span style="color: rgba(255,199,112,1)">0.3%</span>/<span style="color: rgba(255,199,112,1)">0.35%</span>/<span style="color: rgba(255,199,112,1)">0.4%</span>, up to a max increase of <span style="color: rgba(255,199,112,1)">72%</span>/<span style="color: rgba(255,199,112,1)">90%</span>/<span style="color: rgba(255,199,112,1)">108%</span>/<span style="color: rgba(255,199,112,1)">126%</span>/<span style="color: rgba(255,199,112,1)">144%</span>. When the wearer enters combat or uses Ultimate, the wearer gains "King\'s Entertainment," lasting for 3 turn(s). While the wearer holds "King\'s Entertainment," increases all allies\' CRIT DMG by <span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">36%</span>/<span style="color: rgba(255,199,112,1)">42%</span>/<span style="color: rgba(255,199,112,1)">48%</span>. Effects of the same type cannot stack.</p>',
    rarity: lightConeRarities.Five_Star,
    path: paths.Destruction,
    stats: {
      level1: {
        base_hp: 43,
        base_atk: 28,
        base_def: 21,
      },
      level80: {
        base_hp: 952,
        base_atk: 635,
        base_def: 463,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d5/Light_Cone_I_Am_As_You_Behold_Artwork.png/revision/latest',
  },
  Rise_and_Sing: {
    id: 10193,
    name: 'Rise and Sing',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/25/Light_Cone_Rise_and_Sing_Icon.png/revision/latest',
    effect:
      'Improvisation<p>Increases the wearer\'s Max HP by <span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">37.5%</span>/<span style="color: rgba(255,199,112,1)">45%</span>/<span style="color: rgba(255,199,112,1)">52.5%</span>/<span style="color: rgba(255,199,112,1)">60%</span>. After the wearer uses Ultimate, recovers 1 Skill Point for allies. When entering combat, advances the wearer\'s action by <span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">32.5%</span>/<span style="color: rgba(255,199,112,1)">35%</span>/<span style="color: rgba(255,199,112,1)">37.5%</span>/<span style="color: rgba(255,199,112,1)">40%</span> and grants the wearer "New Melody," lasting for 2 turn(s). While the wearer holds "New Melody," all allies\' SPD increases by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">25%</span>/<span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">35%</span>/<span style="color: rgba(255,199,112,1)">40%</span>.</p>',
    path: paths.Remembrance,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 52,
        base_atk: 26,
        base_def: 18,
      },
      level80: {
        base_hp: 1164,
        base_atk: 582,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/9/9e/Light_Cone_Rise_and_Sing_Artwork.png/revision/latest',
  },
  Summer_Rides_the_Surf: {
    id: 10194,
    name: 'Summer Rides the Surf',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/6/6c/Light_Cone_Summer_Rides_the_Surf_Icon.png/revision/latest',
    effect:
      'Waveriding<p>Increases the wearer\'s CRIT Rate by <span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">27%</span>/<span style="color: rgba(255,199,112,1)">30%</span>. When the wearer uses Elation Skill, gains "Updraft," which increases the wearer\'s SPD by <span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>/<span style="color: rgba(255,199,112,1)">36%</span>/<span style="color: rgba(255,199,112,1)">40%</span>. If the Elation Skill used is different from the one used last time, additionally gains "Uptrend," which increases the wearer\'s Elation by <span style="color: rgba(255,199,112,1)">40%</span>/<span style="color: rgba(255,199,112,1)">55%</span>/<span style="color: rgba(255,199,112,1)">70%</span>/<span style="color: rgba(255,199,112,1)">85%</span>/<span style="color: rgba(255,199,112,1)">100%</span>.</p><p>When every wave starts or after the wearer uses Elation Skill 3 time(s), recovers 1 Skill Point.</p><p></p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/e/e6/Light_Cone_Summer_Rides_the_Surf_Artwork.png/revision/latest',
  },
  Race_to_the_Horizon: {
    id: 10195,
    name: 'Race to the Horizon',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/5/51/Light_Cone_Race_to_the_Horizon_Icon.png/revision/latest',
    effect:
      'Overtake<p>Increases the wearer\'s ATK by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">21%</span>/<span style="color: rgba(255,199,112,1)">24%</span>. After the wearer uses Follow-Up ATK, increases their CRIT DMG by <span style="color: rgba(255,199,112,1)">3%</span>/<span style="color: rgba(255,199,112,1)">3.5%</span>/<span style="color: rgba(255,199,112,1)">4%</span>/<span style="color: rgba(255,199,112,1)">4.5%</span>/<span style="color: rgba(255,199,112,1)">5%</span> for 2 turn(s). This effect can stack up to 10 times.</p>',
    path: paths.Hunt,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/3/31/Light_Cone_Race_to_the_Horizon_Artwork.png/revision/latest',
  },
  A_Little_Getaway: {
    id: 10196,
    name: 'A Little Getaway',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/a/af/Light_Cone_A_Little_Getaway_Icon.png/revision/latest',
    effect:
      'Whisper<p>Increases the wearer\'s Elation by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">25%</span>/<span style="color: rgba(255,199,112,1)">30%</span>/<span style="color: rgba(255,199,112,1)">35%</span>/<span style="color: rgba(255,199,112,1)">40%</span>. During the use of Elation Skill by the wearer, ignores <span style="color: rgba(255,199,112,1)">8%</span>/<span style="color: rgba(255,199,112,1)">10%</span>/<span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span> of the target\'s DEF.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 19, base_def: 18 },
      level80: { base_hp: 952, base_atk: 423, base_def: 396 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/b/bb/Light_Cone_A_Little_Getaway_Artwork.png/revision/latest',
  },
  Colors_for_Tomorrow: {
    id: 10394,
    name: 'Colors for Tomorrow',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/71/Light_Cone_Colors_for_Tomorrow_Icon.png/revision/latest',
    effect:
      'Ink Splash<p>Increases the wearer\'s DEF by <span style="color: rgba(255,199,112,1)">48%</span>/<span style="color: rgba(255,199,112,1)">60%</span>/<span style="color: rgba(255,199,112,1)">72%</span>/84%/<span style="color: rgba(255,199,112,1)">96%</span>. When the wearer uses Elation Skill on all allies, increases DMG taken by all enemies by <span style="color: rgba(255,199,112,1)">22%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">33%</span>/<span style="color: rgba(255,199,112,1)">39%</span>/<span style="color: rgba(255,199,112,1)">44%</span>, lasting for 3 turn(s). Regenerates a fixed 10 Energy for the wearer, and restores HP equal to <span style="color: rgba(255,199,112,1)">10%</span>/<span style="color: rgba(255,199,112,1)">13%</span>/<span style="color: rgba(255,199,112,1)">15%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span> of the wearer\'s DEF for all allies.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: {
        base_hp: 48,
        base_atk: 21,
        base_def: 27,
      },
      level80: {
        base_hp: 1058,
        base_atk: 476,
        base_def: 595,
      },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/ce/Light_Cone_Colors_for_Tomorrow_Artwork.png/revision/latest',
  },
  Upon_the_First_Echo_of_Aha: {
    id: 10632,
    name: 'Upon the First Echo of "Aha"',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/7/7e/Light_Cone_Upon_the_First_Echo_of_%22Aha%22_Icon.png/revision/latest',
    effect:
      'Improv Tour<p>Increases the wearer\'s base SPD by <span style="color: rgba(255,199,112,1)">12</span>/<span style="color: rgba(255,199,112,1)">14</span>/<span style="color: rgba(255,199,112,1)">16</span>/<span style="color: rgba(255,199,112,1)">18</span>/<span style="color: rgba(255,199,112,1)">20</span>. When using Skill on one other ally, gains <span style="color: rgba(255,199,112,1)">10</span>/<span style="color: rgba(255,199,112,1)">12</span>/<span style="color: rgba(255,199,112,1)">14</span>/<span style="color: rgba(255,199,112,1)">16</span>/<span style="color: rgba(255,199,112,1)">18 </span>Punchline. This effect can trigger at most once after a gap of every 1 turn(s). Then, enables all allies to ignore <span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">22%</span>/<span style="color: rgba(255,199,112,1)">24%</span> of the enemy target\'s DEF when they deal DMG during this battle. This effect cannot be stacked.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d6/Light_Cone_Upon_the_First_Echo_of_%22Aha%22_Artwork.png/revision/latest',
  },
  See_You_at_the_Worlds_End: {
    id: 10633,
    name: "See You at the World's End!",
    icon_url:
      "https://static.wikia.nocookie.net/houkai-star-rail/images/3/3c/Light_Cone_See_You_at_the_World's_End!_Icon.png/revision/latest",
    effect:
      'Conspirator<p>For every Elation character on the team, increase the wearer\'s CRIT DMG by <span style="color: rgba(255,199,112,1)">6%</span>/<span style="color: rgba(255,199,112,1)">7%</span>/<span style="color: rgba(255,199,112,1)">8%</span>/<span style="color: rgba(255,199,112,1)">9%</span>/<span style="color: rgba(255,199,112,1)">10%</span>. When Aeon ★ Aha is on the field, the wearer\'s CRIT DMG additionally increases by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>.</p>',
    path: paths.Elation,
    rarity: lightConeRarities.Four_Star,
    stats: {
      level1: {
        base_hp: 38,
        base_atk: 21,
        base_def: 18,
      },
      level80: {
        base_hp: 846,
        base_atk: 476,
        base_def: 396,
      },
    },
    full_artwork_url:
      "https://static.wikia.nocookie.net/houkai-star-rail/images/8/8d/Light_Cone_See_You_at_the_World's_End!_Artwork.png/revision/latest",
  },
  No_Shifts_on_Rainy_Days: {
    id: 11117,
    name: 'No Shifts on Rainy Days',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/2/2b/Light_Cone_No_Shifts_on_Rainy_Days_Icon.png/revision/latest',
    effect: 'Slack Off<p>Increases the wearer\'s CRIT DMG by <span style="color: rgba(255,199,112,1)">24%</span>/<span style="color: rgba(255,199,112,1)">28%</span>/<span style="color: rgba(255,199,112,1)">32%</span>/<span style="color: rgba(255,199,112,1)">36%</span>/<span style="color: rgba(255,199,112,1)">40%</span> and Energy Regeneration Rate by <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span>. When the wearer uses a Basic ATK, they gain "Snack," lasting for 2 turns. While "Snack" is active, the wearer\'s ATK increases by <span style="color: rgba(255,199,112,1)">20%</span>/<span style="color: rgba(255,199,112,1)">23%</span>/<span style="color: rgba(255,199,112,1)">26%</span>/<span style="color: rgba(255,199,112,1)">29%</span>/<span style="color: rgba(255,199,112,1)">32%</span>. At the start of battle or when the wearer uses their Ultimate, they gain "Iced Drink," lasting for 3 turns. While "Iced Drink" is active, Basic ATK and Ultimate DMG dealt by the wearer ignores <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span> of the target\'s DEF. When the wearer has both "Snack" and "Iced Drink" simultaneously, they additionally gain "Good Mood," and Basic ATK and Ultimate DMG dealt additionally ignores <span style="color: rgba(255,199,112,1)">12%</span>/<span style="color: rgba(255,199,112,1)">14%</span>/<span style="color: rgba(255,199,112,1)">16%</span>/<span style="color: rgba(255,199,112,1)">18%</span>/<span style="color: rgba(255,199,112,1)">20%</span> of the target\'s DEF.</p>',
    path: paths.Destruction,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/d/d1/Light_Cone_No_Shifts_on_Rainy_Days_Artwork.png/revision/latest',
  },
  Shine_Bright_Like_Her: {
    id: 11118,
    name: 'Shine Bright Like Her',
    icon_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/8/8a/Light_Cone_Shine_Bright_Like_Her_Icon.png/revision/latest',
    effect:
      'Chant<p>Increases the wearer\'s ATK by <span style="color: rgba(255,199,112,1)">36%</span>/<span style="color: rgba(255,199,112,1)">45%</span>/<span style="color: rgba(255,199,112,1)">54%</span>/<span style="color: rgba(255,199,112,1)">63%</span>/<span style="color: rgba(255,199,112,1)">72%</span>. After the wearer uses their Ultimate, advances all allies\' actions by 24%, and the wearer gains "Our Melody," which increases all allies\' CRIT DMG by <span style="color: rgba(255,199,112,1)">40%</span>/<span style="color: rgba(255,199,112,1)">50%</span>/<span style="color: rgba(255,199,112,1)">60%</span>/<span style="color: rgba(255,199,112,1)">70%</span>/<span style="color: rgba(255,199,112,1)">80%</span>, lasting for 4 turn(s).</p>',
    path: paths.Harmony,
    rarity: lightConeRarities.Five_Star,
    stats: {
      level1: { base_hp: 43, base_atk: 26, base_def: 24 },
      level80: { base_hp: 952, base_atk: 582, base_def: 529 },
    },
    full_artwork_url:
      'https://static.wikia.nocookie.net/houkai-star-rail/images/c/c3/Light_Cone_Shine_Bright_Like_Her_Artwork.png/revision/latest',
  },
} as const satisfies Record<string, LightCone>;

export const categories = [
  'Images',
  'Videos',
  'Audio',
  'Documents',
  'Vectors',
  '3D Assets',
  'Persons',
  'Projects',
  'Containers',
  'Localized Audio',
  'Others',
  'Supporting Files',
  'Premiere Projects',
  'Lotties',
  'Approvals',
  'Forms',
  'Release Documents',
  'Text Projects',
  'Objects',
  'HTML Templates',
  'Alternative Layouts',
] as const

export const statuses = ['Processed', 'Transcoding', 'Pending', 'Local file'] as const
export type Category = (typeof categories)[number]
export type Status = (typeof statuses)[number]
export type Sort = 'Library order' | 'Name A–Z' | 'Name Z–A' | 'File type' | 'Status'
export type Scope = 'Browser' | 'Favorites' | 'Local imports'
export type Layout = 'gallery' | 'compact' | 'list'

export interface Asset {
  id: string
  name: string
  folder: string
  category: Category
  status: Status
  format: string
  thumbnail?: string
  file?: File
}

export const folders = [
  '2D Assets for Testing',
  'Marketing Campaign Q4',
  'Raw Footage & Video',
  'Product Photo Shoots',
  'Vector Templates',
  'Press Kits & Branding',
  'UI Components',
  'Audio Assets',
  'Web & Mobile Assets',
  'Archives & Backups',
  'Transcoding Output',
  'Shared Collections',
  'BLAKE3 Duplicate Cache',
  'System Assets',
  'Client Deliverables',
  'Review Queue',
  'Local imports',
]

function formatOf(name: string) {
  const extension = name.slice(name.lastIndexOf('.') + 1)
  return name.includes('.') && extension ? extension.toUpperCase() : 'FILE'
}

export function localAsset(file: File, id: string): Asset {
  const format = formatOf(file.name)
  let category: Category = 'Others'
  if (file.type.startsWith('image/')) category = 'Images'
  else if (file.type.startsWith('audio/')) category = 'Audio'
  else if (file.type.startsWith('video/')) category = 'Videos'
  else if (file.type.startsWith('text/')) category = 'Text Projects'
  else if (format === 'PDF') category = 'Documents'
  else if (['ZIP', 'RAR', '7Z'].includes(format)) category = 'Containers'
  else if (['GLTF', 'OBJ', 'GLB'].includes(format)) category = '3D Assets'
  return {
    id,
    name: file.name,
    format,
    folder: 'Local imports',
    category,
    file,
    status: 'Local file',
  }
}

function sample(
  name: string,
  folder: string,
  category: Category,
  thumbnail?: string,
  status: Status = 'Processed',
): Asset {
  return {
    id: name,
    name,
    folder,
    category,
    status,
    format: formatOf(name),
    thumbnail: thumbnail ? `/dam/${thumbnail}.webp` : undefined,
  }
}

// Preview artwork only; the demo does not have original files or a processing service.
export const sampleAssets: Asset[] = [
  sample('mountain_landscape.jpg', 'Shared Collections/Locations', 'Images', 'mountains'),
  sample('portrait_julia_02.jpg', 'Press Kits & Branding/Portraits', 'Persons', 'julia'),
  sample('assembly_3d.gltf', '2D Assets for Testing/Models', '3D Assets', 'assembly'),
  sample('drone_footage_6k.mp4', 'Raw Footage & Video/Aerial', 'Videos', 'coast', 'Transcoding'),
  sample(
    'campaign_intro.raw',
    'Marketing Campaign Q4/Automotive',
    'Images',
    'sunset-car',
    'Transcoding',
  ),
  sample('form_outline_9401.eps', 'Vector Templates/Outlines', 'Vectors', 'sedan-outline'),
  sample('photo_exterior.jpg', 'Shared Collections/Locations', 'Images', 'bridge'),
  sample('social_ad_motion.gif', 'Marketing Campaign Q4/Social', 'Lotties', 'play', 'Pending'),
  sample('city_drive_01.jpg', 'Product Photo Shoots/Automotive', 'Images', 'street'),
  sample('portrait_alex_01.jpg', 'Press Kits & Branding/Portraits', 'Persons', 'alex'),

  sample('product_phone_blue.jpg', 'Product Photo Shoots/Devices', 'Images', 'phone'),
  sample('waves_intro.mp4', 'Raw Footage & Video/Animation', 'Videos', 'waves'),
  sample('brand_guidelines.pdf', 'Press Kits & Branding/Identity', 'Documents', 'brand'),
  sample('press_event_photo.jpg', 'Press Kits & Branding/Events', 'Images', 'conference'),
  sample('car_photo_red.jpg', 'Product Photo Shoots/Automotive', 'Images', 'red-coupe'),
  sample('cat_meme_avatar.gif', 'Shared Collections/Social', 'Images', 'cat', 'Pending'),
  sample('city_structures.gif', 'Marketing Campaign Q4/Motion', 'Lotties', 'city', 'Pending'),
  sample('studio_lighting.jpg', 'Product Photo Shoots/Studio', 'Images', 'studio'),
  sample(
    'video_b_roll_01.mp4',
    'Raw Footage & Video/Production',
    'Videos',
    'film-crew',
    'Transcoding',
  ),
  sample('video_sample_1080p.mp4', 'Transcoding Output/Video', 'Videos', 'showreel', 'Transcoding'),

  sample('asset_archive.zip', 'Archives & Backups/Exports', 'Containers'),
  sample('setup_client.msi', 'System Assets/Installers', 'Others'),
  sample(
    'transcode_pipeline.pdf',
    'Transcoding Output/Diagrams',
    'Documents',
    'pipeline',
    'Transcoding',
  ),
  sample('character_icons.jpg', '2D Assets for Testing/Sprites', 'Images', 'sprites'),
  sample(
    'transcript_text.txt',
    'Raw Footage & Video/Transcripts',
    'Text Projects',
    undefined,
    'Pending',
  ),
  sample('audi_front.eps', 'Vector Templates/Automotive', 'Vectors', 'suv-front'),
  sample('audi_front_final.ai', 'Client Deliverables/Print', 'Approvals', 'suv-front'),
  sample(
    'api_architecture.pdf',
    'Web & Mobile Assets/Planning',
    'Documents',
    'architecture',
    'Transcoding',
  ),
  sample('aircraft_model.3ds', 'Shared Collections/Models', '3D Assets', 'aircraft', 'Transcoding'),
  sample('web_mockup_v3.webp', 'Web & Mobile Assets/Mockups', 'Alternative Layouts', 'devices'),

  sample('build_server_diagram.png', 'System Assets/Diagrams', 'Images', 'servers'),
  sample('vector_illustrations.svg', 'Vector Templates/Icons', 'Vectors', 'illustrations'),
  sample('audio_voiceover.mp3', 'Audio Assets/Voiceovers', 'Audio'),
  sample('audi_e_tron_side.jpg', 'Product Photo Shoots/Automotive', 'Images', 'blue-side'),
  sample('audi_e_tron_rear.png', 'Product Photo Shoots/Automotive', 'Images', 'blue-rear'),
  sample('mazda_press_kit.pdf', 'Press Kits & Branding/Print', 'Release Documents', 'press-kit'),
  sample('central_backup.zip', 'Archives & Backups/Weekly', 'Containers'),
  sample('sweet_night_audio.mp3', 'Audio Assets/Music', 'Audio'),
  sample('structure_infographic.png', '2D Assets for Testing/Diagrams', 'Images', 'infographic'),
  sample('podcast_track.mp3', 'Audio Assets/Voiceovers', 'Audio'),

  sample('mechanical_parts.webp', 'Shared Collections/Models', 'Objects', 'parts'),
  sample(
    'vehicle_render_3d.jpg',
    'Client Deliverables/Automotive',
    'Images',
    'studio-car',
    'Pending',
  ),
  sample('schematic_diagram.svg', 'Vector Templates/Diagrams', 'Vectors', 'schema'),
  sample('color_syntax_rust.txt', 'System Assets/Snippets', 'Text Projects'),
  sample('clip_test_sample.jpg', 'Raw Footage & Video/Contact sheets', 'Images', 'filmstrip'),
  sample('fleet_car_white.jpg', 'Marketing Campaign Q4/Automotive', 'Images', 'white-car'),
  sample('photo_candid.jpg', 'Shared Collections/Locations', 'Images', 'glass'),
  sample('storyboard.prproj', 'Raw Footage & Video/Production', 'Premiere Projects', 'filmstrip'),
  sample('ui_icons.svg', 'UI Components/Icons', 'Vectors', 'icon-set'),
  sample('release_notes.txt', 'Client Deliverables/Notes', 'Supporting Files'),

  sample(
    'campaign_trailer.prproj',
    'Marketing Campaign Q4/Motion',
    'Premiere Projects',
    'film-crew',
  ),
  sample('interview_fr.wav', 'Audio Assets/Translations', 'Localized Audio'),
  sample('media_release.pdf', 'Client Deliverables/Print', 'Forms', 'architecture'),
  sample('vehicle_editor.fig', 'UI Components/Mockups', 'Projects', 'devices'),
  sample('hero_template.html', 'Web & Mobile Assets/Templates', 'HTML Templates'),
  sample('landing_page.fig', 'UI Components/Mockups', 'Projects', 'icon-set'),
  sample('summer_launch.jpg', 'BLAKE3 Duplicate Cache/Photos', 'Images', 'red-coupe'),
  sample('ambient_audio.wav', 'Audio Assets/Music', 'Audio'),
  sample('portrait_approved.jpg', 'Client Deliverables/Press', 'Approvals', 'julia'),
  sample('coastal_reel.mp4', 'Transcoding Output/Video', 'Videos', 'coast', 'Pending'),
]

export function inFolder(asset: Asset, folder: string) {
  return !folder || asset.folder === folder || asset.folder.startsWith(`${folder}/`)
}

export function sortAssets(assets: Asset[], sort: Sort) {
  switch (sort) {
    case 'Name A–Z':
      return [...assets].sort((a, b) => a.name.localeCompare(b.name))
    case 'Name Z–A':
      return [...assets].sort((a, b) => b.name.localeCompare(a.name))
    case 'File type':
      return [...assets].sort((a, b) => a.format.localeCompare(b.format))
    case 'Status':
      return [...assets].sort((a, b) => a.status.localeCompare(b.status))
    default:
      return assets
  }
}

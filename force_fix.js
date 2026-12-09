const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/components/VaultDashboard.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// The secret media map starts with `(isSecureMediaExpanded ? secretMedia : secretMedia.slice(0, 12)).map(media => (`
// We want to replace everything inside the map function until `))}`

const oldCardRegex = /<div key={media\.id} className="relative group\/media rounded-xl overflow-hidden bg-zinc-100 border border-stone-100 aspect-video flex items-center justify-center cursor-pointer shadow-sm hover:shadow-md transition-all" onClick={\(\) => !isMediaBlurred && setPreviewMedia\(media\)}>[\s\S]*?<Trash2 size={14} \/>\s*<\/button>\s*<\/div>/g;

const newCard = `<div key={media.id} className="relative group/media rounded-xl bg-zinc-100 border border-stone-100 aspect-video flex items-center justify-center cursor-pointer shadow-sm hover:shadow-md transition-all" onClick={() => !isMediaBlurred && setPreviewMedia(media)}>
                      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                        {media.type === 'video' ? (
                          <video src={\`/api/secret-media/\${media.id}\`} className="w-full h-full object-cover pointer-events-none" />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={\`/api/secret-media/\${media.id}\`} alt="Secret Media" className="w-full h-full object-cover pointer-events-none" />
                        )}
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity flex flex-col items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full text-white mt-4 pointer-events-auto">
                            <Maximize size={20} />
                          </div>
                          <span className="text-white text-xs mt-2 font-medium tracking-wide">EXPAND</span>
                        </div>

                        {media.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover/media:opacity-0 transition-opacity">
                            <div className="bg-black/50 p-2 rounded-full"><Play size={20} className="text-white fill-white" /></div>
                          </div>
                        )}
                      </div>
                      
                      {/* Mobile & Hover 3-dot Menu */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); setOpenSecretMenuId(openSecretMenuId === media.id ? null : media.id); }}
                        className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-lg lg:opacity-0 group-hover/media:opacity-100 transition-opacity hover:bg-black/70 shadow-sm z-20"
                        title="Media Actions"
                      >
                        <MoreHorizontal size={16} />
                      </button>

                      {/* Dropdown Menu */}
                      <div className={\`absolute top-10 right-2 w-32 bg-white border border-stone-200 rounded-xl shadow-lg transition-all z-30 overflow-hidden flex flex-col py-1 \${openSecretMenuId === media.id ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}\`}>
                        <a href={\`/api/secret-media/\${media.id}\`} download onClick={(e) => e.stopPropagation()} className="text-xs text-left px-3 py-2 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 transition-colors flex items-center space-x-2">
                          <Download size={12} />
                          <span>Download</span>
                        </a>
                        <button onClick={(e) => { e.stopPropagation(); handleDeleteSecretMedia(media.id, e); setOpenSecretMenuId(null); }} className="text-xs text-left px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors flex items-center space-x-2">
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>`;

content = content.replace(oldCardRegex, newCard);
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed secret media card');

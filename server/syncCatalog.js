import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, pool, isPgConnected } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'public', 'products');
const CATALOG_FILE = path.join(ROOT_DIR, 'src', 'data', 'postgresCatalog.json');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(CATALOG_FILE), { recursive: true });

// Remove old exported product images so no stale products remain
for (const file of fs.readdirSync(OUT_DIR)) {
    fs.unlinkSync(path.join(OUT_DIR, file));
}

const slugify = (text) =>
    (text || 'product')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'product';

const saveDataUrlImage = (dataUrl, filenameBase) => {
    if (!dataUrl || typeof dataUrl !== 'string') return '';
    if (dataUrl.startsWith('data:image/')) {
        const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
        if (match) {
            const rawExt = match[1].toLowerCase();
            const ext = rawExt === 'jpeg' ? 'jpg' : rawExt.replace('+xml', '');
            const filename = `${filenameBase}.${ext}`;
            fs.writeFileSync(path.join(OUT_DIR, filename), Buffer.from(match[2], 'base64'));
            return `products/${filename}`;
        }
    }
    return dataUrl;
};

async function run() {
    await connectDB();
    if (!isPgConnected()) {
        console.error('PostgreSQL is not connected. Aborting sync.');
        process.exit(1);
    }

    const res = await pool.query(
        'SELECT id, name, category, price, mrp, image, images, "isNew", customisable, description FROM products ORDER BY "createdAt" DESC'
    );

    const catalog = res.rows.map((row) => {
        const id = Number(row.id);
        const name = (row.name || '').trim();
        const slug = slugify(name);
        const mainImage = saveDataUrlImage(row.image, `${slug}-${id}`);

        const images = [];
        if (Array.isArray(row.images) && row.images.length > 0) {
            row.images.forEach((img, idx) => {
                if (img === row.image && mainImage) {
                    images.push(mainImage);
                } else {
                    const saved = saveDataUrlImage(img, `${slug}-${id}-${idx + 1}`);
                    if (saved) images.push(saved);
                }
            });
        } else if (mainImage) {
            images.push(mainImage);
        }

        return {
            id,
            name,
            category: row.category,
            price: Number(row.price),
            mrp: row.mrp !== null && row.mrp !== undefined ? Number(row.mrp) : Number(row.price),
            image: mainImage,
            images,
            isNew: Boolean(row.isNew),
            customisable: row.customisable || 'can customise',
            description: row.description || '',
        };
    });

    fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalog, null, 2));
    console.log(`Synced ${catalog.length} product(s) from PostgreSQL to src/data/postgresCatalog.json`);
    catalog.forEach((p) => {
        console.log(`  - [${p.id}] ${p.name} | ${p.category} | ₹${p.price} (MRP ₹${p.mrp}) | ${p.customisable} | images: ${p.images.length}`);
    });

    await pool.end();
}

run().catch((err) => {
    console.error('Sync failed:', err);
    process.exit(1);
});

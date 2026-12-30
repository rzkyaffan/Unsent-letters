const keys = ["explore","about","write","title","sub","city","all","love","memories","regret","gratitude","search","notFound","message","name","anon","mood","photo","lat","lng","send","tooBig","required","aboutText","close","next","hint"];
const make = (v) => Object.fromEntries(keys.map((k, i) => [k, v[i]]));
export const dict = {
  id: make(["Jelajahi","Tentang","Tulis Surat","Tinggalkan sepenggal ceritamu","Surat yang tak pernah terkirim, disematkan di kota tempat ceritanya terjadi.","Cari kota","Semua","Cinta","Kenangan","Penyesalan","Syukur","Cari","Belum ada surat yang cocok.","Isi pesan","Nama pengirim (opsional)","Anonim","Mood","Foto (maks. 2MB)","Lintang","Bujur","Kirim surat","File harus gambar, maksimal 2MB.","Isi pesan, kota, dan koordinat yang valid.","Tempat untuk kata-kata yang belum sempat disampaikan. Putar bola dunia dan baca kisah dari berbagai kota.","Tutup","Surat lain di kota ini","Putar globe, ketuk pin untuk membaca."]),
  en: make(["Explore","About","Write Letter","Leave a piece of your story","Letters never sent, pinned to the city where the story happened.","Search a city","All","Love","Memories","Regret","Gratitude","Search","No matching letters yet.","Your message","Your name (optional)","Anonymous","Mood","Photo (max 2MB)","Latitude","Longitude","Send letter","The file must be an image up to 2MB.","Add a message, a city and valid coordinates.","A place for words that never got said. Spin the globe and read stories from cities around the world.","Close","Another letter from this city","Spin the globe, tap a pin to read."]),
  jp: make(["探す","概要","手紙を書く","あなたの物語のかけらを残そう","届けられなかった手紙を、物語が生まれた街にピン留めします。","都市を検索","すべて","愛","思い出","後悔","感謝","検索","該当する手紙はまだありません。","メッセージ","お名前（任意）","匿名","気持ち","写真（2MBまで）","緯度","経度","手紙を送る","2MB以下の画像を選んでください。","メッセージ、都市、正しい座標を入力してください。","伝えられなかった言葉のための場所です。地球を回して、世界の街の物語を読んでみてください。","閉じる","この街の別の手紙","地球を回して、ピンをタップ。"]),
  es: make(["Explorar","Acerca de","Escribir carta","Deja un pedazo de tu historia","Cartas nunca enviadas, fijadas en la ciudad donde ocurrió la historia.","Buscar ciudad","Todas","Amor","Recuerdos","Arrepentimiento","Gratitud","Buscar","Aún no hay cartas que coincidan.","Tu mensaje","Tu nombre (opcional)","Anónimo","Emoción","Foto (máx. 2MB)","Latitud","Longitud","Enviar carta","El archivo debe ser una imagen de hasta 2MB.","Añade un mensaje, una ciudad y coordenadas válidas.","Un lugar para las palabras que nunca se dijeron. Gira el globo y lee historias de ciudades del mundo.","Cerrar","Otra carta de esta ciudad","Gira el globo y toca un pin."]),
};
export const moods = { love: "#ff5d8f", memories: "#ffb020", regret: "#8b5cf6", gratitude: "#10b981" };
const L = (id, city, lat, lng, mood, sender, text) => ({ id, city, lat, lng, mood, sender, text, photo: `https://picsum.photos/seed/${id}letter/800/500` });
export const seed = [
  L(1,"Tulungagung",-8.0657,111.9025,"memories","Sekar","Bu, aroma kopi di teras rumah masih jadi alasan aku ingin pulang."),
  L(2,"Jakarta",-6.2088,106.8456,"regret","","Harusnya aku turun di halte itu dan bilang jangan pergi."),
  L(3,"Tokyo",35.6762,139.6503,"love","Haru","桜の下で言えなかった「好き」を、ここに置いていきます。"),
  L(4,"Paris",48.8566,2.3522,"love","Camille","I still buy two croissants every Sunday, just in case."),
  L(5,"New York",40.7128,-74.006,"gratitude","Marcus","To the stranger who shared an umbrella on 5th Avenue: you saved a very bad day."),
];

const more = (lang, v) => Object.assign(dict[lang], Object.fromEntries(["sub","aboutText","how1","how2","how3","latest","menu"].map((k, i) => [k, v[i]])));
more("id", ["Ada kata yang tak sempat diucapkan, maaf yang tertahan, dan terima kasih yang terlambat. Tulis suratmu, sematkan di kota tempat ceritanya terjadi, lalu biarkan ia menemukan pembacanya.","Unsent Letters Map adalah peta dunia untuk surat yang tak pernah dikirim. Setiap pin menyimpan cerita seseorang tentang cinta, kenangan, penyesalan, atau rasa syukur. Kamu boleh menulis dengan nama atau tetap anonim.","Pilih kota tempat ceritamu terjadi.","Tulis suratmu, pilih mood, dan tambahkan foto.","Putar globe dan baca surat dari kota lain.","10 surat terbaru","Menu"]);
more("en", ["Some words were never spoken, some apologies held back, some thank-yous came too late. Write your letter, pin it to the city where it happened, and let it find someone who needs to read it.","Unsent Letters Map is a world map for letters that were never sent. Each pin holds someone's story of love, memory, regret or gratitude. Sign with your name or stay anonymous.","Choose the city where your story happened.","Write your letter, pick a mood and add a photo.","Spin the globe and read letters from other cities.","10 newest letters","Menu"]);
more("jp", ["言えなかった言葉、飲み込んだ謝罪、遅すぎた「ありがとう」。手紙を書いて、物語が生まれた街にピン留めしましょう。いつか、それを必要とする誰かに届くかもしれません。","Unsent Letters Mapは、出されなかった手紙のための世界地図です。ひとつひとつのピンに、愛、思い出、後悔、感謝の物語があります。名前を添えても、匿名のままでもかまいません。","物語が生まれた街を選びます。","手紙を書き、気持ちを選んで写真を添えます。","地球を回して、ほかの街の手紙を読みます。","新着の手紙10件","メニュー"]);
more("es", ["Hay palabras que nunca se dijeron, disculpas guardadas y gracias que llegaron tarde. Escribe tu carta, fíjala en la ciudad donde ocurrió y deja que encuentre a quien necesite leerla.","Unsent Letters Map es un mapa del mundo para cartas que nunca se enviaron. Cada pin guarda una historia de amor, recuerdos, arrepentimiento o gratitud. Firma con tu nombre o quédate en el anonimato.","Elige la ciudad donde ocurrió tu historia.","Escribe tu carta, elige una emoción y añade una foto.","Gira el globo y lee cartas de otras ciudades.","10 cartas más recientes","Menú"]);

// SIMULASI: banyak surat di satu wilayah. Ubah ke 0 untuk mematikan.
const SIMULASI = 12;
for (let i = 0; i < SIMULASI; i++) seed.push(L(6 + i, "Jakarta", -6.2088 + (i % 3) * 0.05, 106.8456, Object.keys(moods)[i % 4], `Penulis ${i + 1}`, `Surat simulasi nomor ${i + 1}: ada hal yang masih ingin kusampaikan.`));

export const pinSvg = (c, n = "") => `<svg width="34" height="44" viewBox="0 0 34 44"><ellipse cx="17" cy="39" rx="11" ry="4" fill="${c}" opacity=".45"/><path d="M17 2C8.700 2 3 8 3 16c0 9 14 23 14 23s14-14 14-23C31 8 25.3 2 17 2Z" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="17" cy="15.500" r="7.500" fill="#fff"/><text x="17" y="19" text-anchor="middle" font="700 10px sans-serif" style="font:700 10px sans-serif" fill="#1e1b4b">${n}</text></svg>`;

const extra = { id: ["Lihat asli","Lihat terjemahan","Tambahkan foto","Hapus foto","Di mana ceritanya?","Kata yang belum sampai, punya tempat di sini.","Baca selengkapnya","Suratmu berhasil dikirim."], en: ["Show original","Show translation","Add a photo","Remove photo","Where did it happen?","Words that never arrived have a place here.","Read more","Your letter has been sent."], jp: ["原文を見る","翻訳を見る","写真を追加","写真を削除","どこでの物語？","届かなかった言葉の居場所。","続きを読む","手紙を送りました。"], es: ["Ver original","Ver traducción","Añadir foto","Quitar foto","¿Dónde ocurrió?","Las palabras que no llegaron tienen un lugar aquí.","Leer más","Tu carta se ha enviado."] };
Object.entries(extra).forEach(([l, v]) => ["original","translated","choose","remove","where","quote","more","saved"].forEach((k, i) => (dict[l][k] = v[i])));

const cityNames = { jp: { Tulungagung: "トゥルンアグン", Jakarta: "ジャカルタ", Tokyo: "東京", Paris: "パリ", "New York": "ニューヨーク" }, es: { Tokyo: "Tokio", Paris: "París", "New York": "Nueva York" } };
export const cityName = (c, lang) => cityNames[lang]?.[c] || c;
// Bentuk data sama dengan calon kolom database: lang (bahasa asli) + i18n (terjemahan)
export const textOf = (l, lang) => (lang === l.lang ? l.text : l.i18n?.[lang] || l.text);

const tr = [
  ["id", { en: "Mom, the smell of coffee on our porch is still why I want to come home.", jp: "お母さん、縁側のコーヒーの香りが、今も帰りたくなる理由です。", es: "Mamá, el olor a café en el porche sigue siendo la razón por la que quiero volver." }],
  ["id", { en: "I should have gotten off at that stop and said, don't go.", jp: "あの停留所で降りて、「行かないで」と言うべきだった。", es: "Debí bajarme en esa parada y decirte que no te fueras." }],
  ["jp", { id: "\"Aku suka kamu\" yang tak sempat terucap di bawah sakura, kutinggalkan di sini.", en: "The \"I love you\" I couldn't say under the cherry blossoms, I leave it here.", es: "El «te quiero» que no pude decir bajo los cerezos, lo dejo aquí." }],
  ["en", { id: "Setiap Minggu aku masih membeli dua croissant, siapa tahu.", jp: "今も日曜日にはクロワッサンを二つ買う。もしもの時のために。", es: "Todavía compro dos cruasanes cada domingo, por si acaso." }],
  ["en", { id: "Untuk orang asing yang berbagi payung di 5th Avenue: kamu menyelamatkan hari yang sangat buruk.", jp: "5番街で傘に入れてくれた見知らぬ人へ。あなたは最悪の一日を救ってくれました。", es: "Al desconocido que compartió su paraguas en la Quinta Avenida: salvaste un día muy malo." }],
];
seed.slice(5).forEach((l) => (l.photo = "/default-letter.svg"));
seed.forEach((l, i) => Object.assign(l, tr[i] ? { lang: tr[i][0], i18n: tr[i][1] } : { lang: "id", i18n: { en: `Test letter ${l.id - 5}: there is still something I want to say.`, jp: `テストの手紙 ${l.id - 5}：まだ伝えたいことがあります。`, es: `Carta de prueba ${l.id - 5}: aún hay algo que quiero decir.` } }));

// Tanggal + jam sampai detik, mengikuti zona waktu pembaca
const LOCALES = { id: "id-ID", en: "en-GB", jp: "ja-JP", es: "es-ES" };
export const formatDate = (value, lang) => new Date(value).toLocaleString(LOCALES[lang], { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });

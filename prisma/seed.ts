// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // ── Admin User ──────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@Sahr2024!', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sahr.sa' },
    update: {},
    create: {
      email: 'admin@sahr.sa',
      name: 'مدير سحر',
      password: adminPassword,
      role: 'SUPER_ADMIN',
      emailVerified: new Date(),
    },
  })

  // ── Demo Customer ────────────────────────────────
  const customerPassword = await bcrypt.hash('Customer@123', 12)
  const customer = await prisma.user.upsert({
    where: { email: 'noura@example.com' },
    update: {},
    create: {
      email: 'noura@example.com',
      name: 'نورة الأحمدي',
      password: customerPassword,
      phone: '0501234567',
      role: 'CUSTOMER',
      emailVerified: new Date(),
    },
  })

  // ── Address ──────────────────────────────────────
  await prisma.address.upsert({
    where: { id: 'seed-address-1' },
    update: {},
    create: {
      id: 'seed-address-1',
      userId: customer.id,
      fullName: 'نورة الأحمدي',
      phone: '0501234567',
      city: 'الرياض',
      district: 'حي النرجس',
      street: 'شارع الملك فهد',
      building: 'مبنى 12',
      zipCode: '12345',
      isDefault: true,
    },
  })

  // ── Categories ───────────────────────────────────
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'otour' },
      update: {},
      create: { nameAr: 'عطور', nameEn: 'Perfumes', slug: 'otour', icon: '🫙', sortOrder: 1, isActive: true, isFeatured: true, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600' },
    }),
    prisma.category.upsert({
      where: { slug: 'makeup' },
      update: {},
      create: { nameAr: 'مكياج', nameEn: 'Makeup', slug: 'makeup', icon: '💄', sortOrder: 2, isActive: true, isFeatured: true, image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600' },
    }),
    prisma.category.upsert({
      where: { slug: 'skincare' },
      update: {},
      create: { nameAr: 'عناية بالبشرة', nameEn: 'Skincare', slug: 'skincare', icon: '✨', sortOrder: 3, isActive: true, isFeatured: true, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600' },
    }),
    prisma.category.upsert({
      where: { slug: 'haircare' },
      update: {},
      create: { nameAr: 'عناية بالشعر', nameEn: 'Hair Care', slug: 'haircare', icon: '💆', sortOrder: 4, isActive: true, isFeatured: false, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600' },
    }),
    prisma.category.upsert({
      where: { slug: 'body-care' },
      update: {},
      create: { nameAr: 'عناية بالجسم', nameEn: 'Body Care', slug: 'body-care', icon: '🧴', sortOrder: 5, isActive: true, isFeatured: true, image: 'https://images.unsplash.com/photo-1571782742578-0197fb7a8e85?w=600' },
    }),
  ])

  const [catPerfume, catMakeup, catSkincare, catHair, catBody] = categories

  // ── Products ─────────────────────────────────────
  const productsData = [
    {
      nameAr: 'عطر الليل الذهبي',
      nameEn: 'Golden Night Perfume',
      slug: 'golden-night-perfume',
      descriptionAr: 'عطر ذهبي ساحر يجمع بين خشب العود الأصيل والمسك الأبيض مع لمسات من الزعفران الإيراني الفاخر. تحفة عطرية تدوم طوال اليوم مع أثر طويل يترك انطباعاً لا يُنسى.',
      shortDescAr: 'عطر فاخر بالعود والمسك الأبيض',
      price: 580,
      comparePrice: null,
      costPrice: 200,
      sku: 'PRF-GN-001',
      categoryId: catPerfume.id,
      brand: 'سحر',
      stock: 45,
      isActive: true,
      isFeatured: true,
      isNew: true,
      isBestseller: true,
      tags: ['عود', 'مسك', 'فاخر', 'رجالي', 'نسائي'],
      images: [
        { url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800', isPrimary: false },
      ],
      variants: [
        { nameAr: '50 مل', nameEn: '50ml', sku: 'PRF-GN-001-50', price: 420, stock: 20 },
        { nameAr: '100 مل', nameEn: '100ml', sku: 'PRF-GN-001-100', price: 580, stock: 15 },
        { nameAr: '200 مل', nameEn: '200ml', sku: 'PRF-GN-001-200', price: 850, stock: 10 },
      ],
    },
    {
      nameAr: 'وردة الشرق',
      nameEn: 'Rose of the East',
      slug: 'rose-of-the-east',
      descriptionAr: 'عطر نسائي رومانسي مستوحى من أجمل حدائق الورود في بلاد الشام. يمزج بين الورود الفرنسية والياسمين المصري مع قاعدة من العنبر الدافئ.',
      shortDescAr: 'عطر ورود فاخر للمرأة الرومانسية',
      price: 420,
      comparePrice: 560,
      costPrice: 150,
      sku: 'PRF-RE-002',
      categoryId: catPerfume.id,
      brand: 'سحر',
      stock: 30,
      isActive: true,
      isFeatured: true,
      isNew: false,
      isBestseller: true,
      tags: ['ورود', 'ياسمين', 'نسائي', 'رومانسي'],
      images: [
        { url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800', isPrimary: false },
      ],
      variants: [
        { nameAr: '30 مل', nameEn: '30ml', sku: 'PRF-RE-002-30', price: 280, stock: 15 },
        { nameAr: '75 مل', nameEn: '75ml', sku: 'PRF-RE-002-75', price: 420, stock: 10 },
      ],
    },
    {
      nameAr: 'الأميرة',
      nameEn: 'The Princess',
      slug: 'the-princess-perfume',
      descriptionAr: 'عطر فاخر استثنائي من أرقى دور العطور. يفتتح بنفحات الفاكهة الطازجة ثم ينكشف عن قلب من الورود النادرة وخشب الأرز الأطلسي.',
      shortDescAr: 'العطر الفاخر للمرأة الاستثنائية',
      price: 750,
      comparePrice: null,
      costPrice: 280,
      sku: 'PRF-PR-003',
      categoryId: catPerfume.id,
      brand: 'سحر',
      stock: 20,
      isActive: true,
      isFeatured: true,
      isNew: true,
      isBestseller: false,
      tags: ['فاخر', 'ورود', 'أرز', 'حصري'],
      images: [
        { url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '50 مل', nameEn: '50ml', sku: 'PRF-PR-003-50', price: 750, stock: 20 },
      ],
    },
    {
      nameAr: 'مسك أبيض نقي',
      nameEn: 'Pure White Musk',
      slug: 'pure-white-musk',
      descriptionAr: 'مسك أبيض نقي ناعم يلف الجسم بعبق ربيعي خالد. مثالي للاستخدام اليومي وفي المناسبات الرسمية.',
      shortDescAr: 'مسك أبيض للاستخدام اليومي',
      price: 320,
      comparePrice: null,
      costPrice: 110,
      sku: 'PRF-WM-004',
      categoryId: catPerfume.id,
      brand: 'سحر',
      stock: 60,
      isActive: true,
      isFeatured: false,
      isNew: false,
      isBestseller: true,
      tags: ['مسك', 'يومي', 'خفيف'],
      images: [
        { url: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '100 مل', nameEn: '100ml', sku: 'PRF-WM-004-100', price: 320, stock: 60 },
      ],
    },
    {
      nameAr: 'أحمر شفاه كراميل',
      nameEn: 'Caramel Lip Color',
      slug: 'caramel-lip-color',
      descriptionAr: 'أحمر شفاه فاخر بصبغة كراميل دافئة. تركيبة مرطبة تدوم 8 ساعات مع لمعان طبيعي راقٍ.',
      shortDescAr: 'أحمر شفاه مطفأ يدوم 8 ساعات',
      price: 185,
      comparePrice: null,
      costPrice: 55,
      sku: 'MKP-LS-001',
      categoryId: catMakeup.id,
      brand: 'سحر',
      stock: 80,
      isActive: true,
      isFeatured: true,
      isNew: true,
      isBestseller: false,
      tags: ['شفاه', 'مكياج', 'مرطب'],
      images: [
        { url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: 'كراميل', nameEn: 'Caramel', sku: 'MKP-LS-001-C', price: 185, stock: 30 },
        { nameAr: 'ورديات', nameEn: 'Blush Pink', sku: 'MKP-LS-001-P', price: 185, stock: 25 },
        { nameAr: 'عنابي', nameEn: 'Berry', sku: 'MKP-LS-001-B', price: 185, stock: 25 },
      ],
    },
    {
      nameAr: 'فاونديشن ناعم',
      nameEn: 'Velvet Foundation',
      slug: 'velvet-foundation',
      descriptionAr: 'فاونديشن سائل بتغطية كاملة وطبيعية. مناسب لجميع أنواع البشرة مع حماية SPF 30 مدمجة.',
      shortDescAr: 'فاونديشن طبيعي تغطية كاملة SPF30',
      price: 280,
      comparePrice: 350,
      costPrice: 90,
      sku: 'MKP-FD-002',
      categoryId: catMakeup.id,
      brand: 'سحر',
      stock: 55,
      isActive: true,
      isFeatured: false,
      isNew: false,
      isBestseller: true,
      tags: ['فاونديشن', 'SPF', 'تغطية'],
      images: [
        { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: 'فاتح جداً', nameEn: 'Very Fair', sku: 'MKP-FD-002-VF', price: 280, stock: 10 },
        { nameAr: 'فاتح', nameEn: 'Fair', sku: 'MKP-FD-002-F', price: 280, stock: 15 },
        { nameAr: 'متوسط', nameEn: 'Medium', sku: 'MKP-FD-002-M', price: 280, stock: 20 },
        { nameAr: 'غامق', nameEn: 'Dark', sku: 'MKP-FD-002-D', price: 280, stock: 10 },
      ],
    },
    {
      nameAr: 'سيروم الذهب 24K',
      nameEn: '24K Gold Serum',
      slug: '24k-gold-serum',
      descriptionAr: 'سيروم فاخر يحتوي على 24K ذهب حقيقي مع مستخلصات الكافيار وحمض الهيالورونيك. يجدد البشرة ويمنحها توهجاً ملكياً.',
      shortDescAr: 'سيروم بالذهب الحقيقي للبشرة المتوهجة',
      price: 450,
      comparePrice: null,
      costPrice: 160,
      sku: 'SKN-SR-001',
      categoryId: catSkincare.id,
      brand: 'سحر',
      stock: 35,
      isActive: true,
      isFeatured: true,
      isNew: true,
      isBestseller: true,
      tags: ['ذهب', 'سيروم', 'ترطيب', 'فاخر'],
      images: [
        { url: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800', isPrimary: false },
      ],
      variants: [
        { nameAr: '30 مل', nameEn: '30ml', sku: 'SKN-SR-001-30', price: 450, stock: 35 },
      ],
    },
    {
      nameAr: 'كريم الليل الملكي',
      nameEn: 'Royal Night Cream',
      slug: 'royal-night-cream',
      descriptionAr: 'كريم ترطيب ليلي مكثف بمستخلص اللبان الأبيض الإثيوبي والزيوت النادرة. يعمل أثناء النوم لتجديد خلايا البشرة.',
      shortDescAr: 'كريم ترطيب ليلي مكثف',
      price: 380,
      comparePrice: 480,
      costPrice: 130,
      sku: 'SKN-CR-002',
      categoryId: catSkincare.id,
      brand: 'سحر',
      stock: 28,
      isActive: true,
      isFeatured: true,
      isNew: false,
      isBestseller: true,
      tags: ['كريم ليلي', 'ترطيب', 'لبان'],
      images: [
        { url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '50 مل', nameEn: '50ml', sku: 'SKN-CR-002-50', price: 380, stock: 28 },
      ],
    },
    {
      nameAr: 'زيت الورد الدمشقي',
      nameEn: 'Damascus Rose Oil',
      slug: 'damascus-rose-oil',
      descriptionAr: 'زيت الورد الدمشقي المستخلص بالبخار البارد. 100% نقي يعالج التجاعيد ويمنح البشرة شباباً دائماً.',
      shortDescAr: 'زيت ورد دمشقي نقي 100%',
      price: 520,
      comparePrice: null,
      costPrice: 200,
      sku: 'SKN-OL-003',
      categoryId: catSkincare.id,
      brand: 'سحر',
      stock: 18,
      isActive: true,
      isFeatured: false,
      isNew: true,
      isBestseller: false,
      tags: ['ورد', 'زيت', 'طبيعي', 'تجاعيد'],
      images: [
        { url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '15 مل', nameEn: '15ml', sku: 'SKN-OL-003-15', price: 520, stock: 18 },
      ],
    },
    {
      nameAr: 'شامبو بالأرغان',
      nameEn: 'Argan Shampoo',
      slug: 'argan-shampoo',
      descriptionAr: 'شامبو فاخر بزيت الأرغان المغربي النقي. يغذي الشعر ويمنحه لمعاناً استثنائياً.',
      shortDescAr: 'شامبو بزيت الأرغان للشعر اللامع',
      price: 145,
      comparePrice: null,
      costPrice: 45,
      sku: 'HR-SH-001',
      categoryId: catHair.id,
      brand: 'سحر',
      stock: 90,
      isActive: true,
      isFeatured: false,
      isNew: false,
      isBestseller: false,
      tags: ['شامبو', 'أرغان', 'شعر'],
      images: [
        { url: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '400 مل', nameEn: '400ml', sku: 'HR-SH-001-400', price: 145, stock: 90 },
      ],
    },
    {
      nameAr: 'لوشن جسم بالياسمين',
      nameEn: 'Jasmine Body Lotion',
      slug: 'jasmine-body-lotion',
      descriptionAr: 'لوشن جسم فاخر برائحة الياسمين الطبيعي. يرطب البشرة ويمنحها نعومة استثنائية.',
      shortDescAr: 'لوشن جسم بالياسمين الطبيعي',
      price: 195,
      comparePrice: 240,
      costPrice: 60,
      sku: 'BD-LT-001',
      categoryId: catBody.id,
      brand: 'سحر',
      stock: 65,
      isActive: true,
      isFeatured: true,
      isNew: false,
      isBestseller: false,
      tags: ['لوشن', 'ياسمين', 'ترطيب'],
      images: [
        { url: 'https://images.unsplash.com/photo-1571782742578-0197fb7a8e85?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '250 مل', nameEn: '250ml', sku: 'BD-LT-001-250', price: 195, stock: 65 },
      ],
    },
    {
      nameAr: 'كريم الوجه الماسي',
      nameEn: 'Diamond Face Cream',
      slug: 'diamond-face-cream',
      descriptionAr: 'كريم وجه فاخر يحتوي على مستخلص الماس وفيتامين C المستقر. يشرق البشرة ويقلل البقع الداكنة.',
      shortDescAr: 'كريم وجه بمستخلص الماس وفيتامين C',
      price: 620,
      comparePrice: null,
      costPrice: 230,
      sku: 'SKN-CR-004',
      categoryId: catSkincare.id,
      brand: 'سحر',
      stock: 12,
      isActive: true,
      isFeatured: true,
      isNew: true,
      isBestseller: false,
      tags: ['كريم', 'ماس', 'تبييض', 'فاخر'],
      images: [
        { url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800', isPrimary: true },
      ],
      variants: [
        { nameAr: '50 مل', nameEn: '50ml', sku: 'SKN-CR-004-50', price: 620, stock: 12 },
      ],
    },
  ]

  for (const productData of productsData) {
    const { images, variants, ...data } = productData
    const existing = await prisma.product.findUnique({ where: { slug: data.slug } })
    if (!existing) {
      const product = await prisma.product.create({
        data: {
          ...data,
          price: data.price,
          comparePrice: data.comparePrice ?? undefined,
          costPrice: data.costPrice ?? undefined,
        },
      })
      for (let i = 0; i < images.length; i++) {
        await prisma.productImage.create({
          data: { productId: product.id, url: images[i].url, isPrimary: images[i].isPrimary, sortOrder: i },
        })
      }
      for (const v of variants) {
        await prisma.productVariant.create({ data: { ...v, productId: product.id } })
      }
    }
  }

  // ── Coupons ──────────────────────────────────────
  const coupons = [
    { code: 'SAHR20', nameAr: 'خصم 20٪ على جميع المنتجات', type: 'PERCENTAGE', value: 20, isActive: true },
    { code: 'GOLD100', nameAr: 'خصم 100 ريال', type: 'FIXED', value: 100, minOrderAmount: 300, isActive: true },
    { code: 'NEWUSER', nameAr: 'خصم 15٪ للمستخدم الجديد', type: 'PERCENTAGE', value: 15, maxUses: 1, isActive: true },
    { code: 'FREESHIP', nameAr: 'شحن مجاني', type: 'FREE_SHIPPING', value: 0, isActive: true },
  ]

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {},
      create: coupon,
    })
  }

  // ── Banners ──────────────────────────────────────
  const banners = [
    {
      titleAr: 'مجموعة سحر الفاخرة',
      subtitleAr: 'اكتشفي عالم الأناقة العربية',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=1600',
      link: '/categories/otour',
      buttonText: 'تسوقي الآن',
      placement: 'HERO',
      sortOrder: 1,
      isActive: true,
    },
    {
      titleAr: 'عروض العيد',
      subtitleAr: 'خصم يصل إلى ٤٠٪',
      image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=1600',
      link: '/sale',
      buttonText: 'اكتشفي العروض',
      placement: 'HERO',
      sortOrder: 2,
      isActive: true,
    },
  ]

  for (const banner of banners) {
    const count = await prisma.banner.count({ where: { titleAr: banner.titleAr } })
    if (count === 0) await prisma.banner.create({ data: banner })
  }

  // ── Settings ─────────────────────────────────────
  const settings = [
    { key: 'store_name', value: 'سحر' },
    { key: 'store_email', value: 'info@sahr.sa' },
    { key: 'store_phone', value: '+966-11-000-0000' },
    { key: 'shipping_free_threshold', value: '200' },
    { key: 'shipping_cost', value: '25' },
    { key: 'tax_rate', value: '15' },
    { key: 'currency', value: 'SAR' },
    { key: 'currency_symbol', value: 'ر.س' },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    })
  }

  // ── Sample reviews ────────────────────────────────
  const perfume1 = await prisma.product.findUnique({ where: { slug: 'golden-night-perfume' } })
  if (perfume1) {
    const existing = await prisma.review.findFirst({ where: { productId: perfume1.id, userId: customer.id } })
    if (!existing) {
      await prisma.review.create({
        data: { productId: perfume1.id, userId: customer.id, rating: 5, titleAr: 'رائعة', bodyAr: 'من أجمل العطور التي استخدمتها، تدوم طويلاً وتجذب الانتباه', isApproved: true },
      })
    }
  }

  // ── Sample order ──────────────────────────────────
  if (perfume1) {
    const orderCount = await prisma.order.count({ where: { userId: customer.id } })
    if (orderCount === 0) {
      await prisma.order.create({
        data: {
          orderNumber: 'SAH-202501001',
          userId: customer.id,
          status: 'DELIVERED',
          paymentStatus: 'PAID',
          paymentMethod: 'CASH_ON_DELIVERY',
          subtotal: 580,
          total: 667,
          taxAmount: 87,
          shippingCost: 0,
          shippingName: 'نورة الأحمدي',
          shippingPhone: '0501234567',
          shippingCity: 'الرياض',
          shippingDistrict: 'حي النرجس',
          shippingStreet: 'شارع الملك فهد',
          items: {
            create: [{
              productId: perfume1.id,
              nameAr: perfume1.nameAr,
              price: 580,
              quantity: 1,
              subtotal: 580,
            }],
          },
          statusLogs: {
            create: [
              { status: 'PENDING', note: 'تم استلام الطلب' },
              { status: 'CONFIRMED', note: 'تم تأكيد الطلب' },
              { status: 'SHIPPED', note: 'تم الشحن' },
              { status: 'DELIVERED', note: 'تم التسليم' },
            ],
          },
        },
      })
    }
  }

  console.log('✅ Database seeded successfully!')
  console.log('👤 Admin: admin@sahr.sa / Admin@Sahr2024!')
  console.log('👤 Customer: noura@example.com / Customer@123')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())

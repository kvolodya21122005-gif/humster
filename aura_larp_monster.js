// ==========================================
// ОКРЕМИЙ МОДУЛЬ: АУРА ЛАРП МОНСТЕР (v9)
// Підключення в index.html: <script src="aura_larp_monster.js"></script>
// ==========================================

(function () {
    const STORAGE_KEY = 'hrundel_aura_larp_monster_v3';

    // Конфігурація всіх 220 сходинок (сходинка / множник / ціна в ларпах)
    const STAIRS_CONFIG = [
        { step: 1, mult: 1.0, cost: 0 },
        { step: 2, mult: 1.1, cost: 1 },
        { step: 3, mult: 1.2, cost: 2 },
        { step: 4, mult: 1.3, cost: 3 },
        { step: 5, mult: 1.5, cost: 6 },
        { step: 6, mult: 1.7, cost: 8 },
        { step: 7, mult: 1.9, cost: 12 },
        { step: 8, mult: 2.1, cost: 15 },
        { step: 9, mult: 2.3, cost: 18 },
        { step: 10, mult: 2.5, cost: 20 },
        { step: 11, mult: 2.7, cost: 27 },
        { step: 12, mult: 3.0, cost: 32 },
        { step: 13, mult: 3.2, cost: 36 },
        { step: 14, mult: 3.5, cost: 58 },
        { step: 15, mult: 3.8, cost: 70 },
        { step: 16, mult: 4.0, cost: 83 },
        { step: 17, mult: 4.3, cost: 119 },
        { step: 18, mult: 4.5, cost: 136 },
        { step: 19, mult: 4.7, cost: 165 },
        { step: 20, mult: 5.0, cost: 172 },
        { step: 21, mult: 5.3, cost: 215 },
        { step: 22, mult: 5.6, cost: 260 },
        { step: 23, mult: 6.0, cost: 430 },
        { step: 24, mult: 6.4, cost: 590 },
        { step: 25, mult: 6.7, cost: 620 },
        { step: 26, mult: 7.0, cost: 850 },
        { step: 27, mult: 7.3, cost: 980 },
        { step: 28, mult: 7.7, cost: 1030 },
        { step: 29, mult: 8.1, cost: 1170 },
        { step: 30, mult: 8.5, cost: 1350 },
        { step: 31, mult: 9.0, cost: 1380 },
        { step: 32, mult: 9.5, cost: 1800 },
        { step: 33, mult: 10.0, cost: 2050 },
        { step: 34, mult: 10.5, cost: 2410 },
        { step: 35, mult: 11.0, cost: 3200 },
        { step: 36, mult: 11.5, cost: 3640 },
        { step: 37, mult: 12.0, cost: 4660 },
        { step: 38, mult: 12.6, cost: 5390 },
        { step: 39, mult: 13.3, cost: 5570 },
        { step: 40, mult: 14.0, cost: 5590 },
        { step: 41, mult: 14.8, cost: 6350 },
        { step: 42, mult: 15.7, cost: 8400 },
        { step: 43, mult: 16.5, cost: 12300 },
        { step: 44, mult: 17.4, cost: 14600 },
        { step: 45, mult: 18.3, cost: 18900 },
        { step: 46, mult: 19.1, cost: 26400 },
        { step: 47, mult: 20.0, cost: 32756 },
        { step: 48, mult: 21.0, cost: 39000 },
        { step: 49, mult: 22.0, cost: 46000 },
        { step: 50, mult: 23.0, cost: 58000 },
        { step: 51, mult: 24.0, cost: 64000 },
        { step: 52, mult: 25.0, cost: 77000 },
        { step: 53, mult: 26.0, cost: 109000 },
        { step: 54, mult: 27.0, cost: 134000 },
        { step: 55, mult: 28.0, cost: 148000 },
        { step: 56, mult: 29.1, cost: 169000 },
        { step: 57, mult: 30.2, cost: 186000 },
        { step: 58, mult: 31.3, cost: 216000 },
        { step: 59, mult: 32.4, cost: 293000 },
        { step: 60, mult: 33.5, cost: 342000 },
        { step: 61, mult: 34.7, cost: 375000 },
        { step: 62, mult: 35.8, cost: 410000 },
        { step: 63, mult: 37.0, cost: 440000 },
        { step: 64, mult: 38.3, cost: 460000 },
        { step: 65, mult: 39.5, cost: 520000 },
        { step: 66, mult: 40.6, cost: 590000 },
        { step: 67, mult: 41.7, cost: 676767 },
        { step: 68, mult: 42.8, cost: 720000 },
        { step: 69, mult: 43.9, cost: 780000 },
        { step: 70, mult: 45.0, cost: 850000 },
        { step: 71, mult: 46.2, cost: 930000 },
        { step: 72, mult: 47.4, cost: 1040000 },
        { step: 73, mult: 48.6, cost: 1090000 },
        { step: 74, mult: 49.7, cost: 1160000 },
        { step: 75, mult: 50.9, cost: 1420000 },
        { step: 76, mult: 52.0, cost: 1630000 },
        { step: 77, mult: 53.2, cost: 1780000 },
        { step: 78, mult: 54.4, cost: 2020000 },
        { step: 79, mult: 55.7, cost: 2290000 },
        { step: 80, mult: 57.0, cost: 2530000 },
        { step: 81, mult: 58.3, cost: 2760000 },
        { step: 82, mult: 59.5, cost: 3140000 },
        { step: 83, mult: 60.7, cost: 3420000 },
        { step: 84, mult: 62.0, cost: 3680000 },
        { step: 85, mult: 63.3, cost: 3930000 },
        { step: 86, mult: 64.6, cost: 4450000 },
        { step: 87, mult: 66.0, cost: 4990000 },
        { step: 88, mult: 67.3, cost: 5330000 },
        { step: 89, mult: 68.6, cost: 5970000 },
        { step: 90, mult: 70.0, cost: 6500000 },
        { step: 91, mult: 71.5, cost: 7200000 },
        { step: 92, mult: 73.0, cost: 9400000 },
        { step: 93, mult: 74.5, cost: 10800000 },
        { step: 94, mult: 76.0, cost: 12000000 },
        { step: 95, mult: 77.5, cost: 14300000 },
        { step: 96, mult: 79.0, cost: 16500000 },
        { step: 97, mult: 80.5, cost: 19100000 },
        { step: 98, mult: 82.0, cost: 23400000 },
        { step: 99, mult: 83.5, cost: 25600000 },
        { step: 100, mult: 85.0, cost: 29200000 },
        { step: 101, mult: 87.0, cost: 23400000 },
        { step: 102, mult: 89.0, cost: 27500000 },
        { step: 103, mult: 91.0, cost: 32000000 },
        { step: 104, mult: 93.0, cost: 39000000 },
        { step: 105, mult: 95.0, cost: 44000000 },
        { step: 106, mult: 97.0, cost: 52000000 },
        { step: 107, mult: 100.0, cost: 61000000 },
        { step: 108, mult: 102.0, cost: 68000000 },
        { step: 109, mult: 105.0, cost: 76000000 },
        { step: 110, mult: 107.0, cost: 83000000 },
        { step: 111, mult: 110.0, cost: 96000000 },
        { step: 112, mult: 112.0, cost: 134000000 },
        { step: 113, mult: 115.0, cost: 165000000 },
        { step: 114, mult: 117.0, cost: 220000000 },
        { step: 115, mult: 120.0, cost: 260000000 },
        { step: 116, mult: 122.0, cost: 310000000 },
        { step: 117, mult: 125.0, cost: 370000000 },
        { step: 118, mult: 127.0, cost: 420000000 },
        { step: 119, mult: 130.0, cost: 490000000 },
        { step: 120, mult: 132.0, cost: 520000000 },
        { step: 121, mult: 136.0, cost: 750000000 },
        { step: 122, mult: 140.0, cost: 920000000 },
        { step: 123, mult: 144.0, cost: 1270000000 },
        { step: 124, mult: 148.0, cost: 1860000000 },
        { step: 125, mult: 152.0, cost: 2530000000 },
        { step: 126, mult: 156.0, cost: 3890000000 },
        { step: 127, mult: 160.0, cost: 4240000000 },
        { step: 128, mult: 163.0, cost: 5410000000 },
        { step: 129, mult: 166.0, cost: 7730000000 },
        { step: 130, mult: 170.0, cost: 8980000000 },
        { step: 131, mult: 174.0, cost: 13400000000 },
        { step: 132, mult: 177.0, cost: 17900000000 },
        { step: 133, mult: 180.0, cost: 24600000000 },
        { step: 134, mult: 184.0, cost: 27000000000 },
        { step: 135, mult: 188.0, cost: 34000000000 },
        { step: 136, mult: 192.0, cost: 39000000000 },
        { step: 137, mult: 196.0, cost: 43000000000 },
        { step: 138, mult: 200.0, cost: 46000000000 },
        { step: 139, mult: 205.0, cost: 57000000000 },
        { step: 140, mult: 210.0, cost: 70000000000 },
        { step: 141, mult: 215.0, cost: 90000000000 },
        { step: 142, mult: 220.0, cost: 120000000000 },
        { step: 143, mult: 225.0, cost: 140000000000 },
        { step: 144, mult: 230.0, cost: 170000000000 },
        { step: 145, mult: 235.0, cost: 210000000000 },
        { step: 146, mult: 240.0, cost: 250000000000 },
        { step: 147, mult: 245.0, cost: 340000000000 },
        { step: 148, mult: 250.0, cost: 420000000000 },
        { step: 149, mult: 260.0, cost: 500000000000 },
        { step: 150, mult: 270.0, cost: 600000000000 },
        { step: 151, mult: 280.0, cost: 750000000000 },
        { step: 152, mult: 290.0, cost: 900000000000 },
        { step: 153, mult: 300.0, cost: 1200000000000 },
        { step: 154, mult: 310.0, cost: 1600000000000 },
        { step: 155, mult: 325.0, cost: 2000000000000 },
        { step: 156, mult: 340.0, cost: 2500000000000 },
        { step: 157, mult: 355.0, cost: 2800000000000 },
        { step: 158, mult: 370.0, cost: 3200000000000 },
        { step: 159, mult: 385.0, cost: 3600000000000 },
        { step: 160, mult: 400.0, cost: 4000000000000 },
        { step: 161, mult: 420.0, cost: 4500000000000 },
        { step: 162, mult: 440.0, cost: 5000000000000 },
        { step: 163, mult: 460.0, cost: 5500000000000 },
        { step: 164, mult: 480.0, cost: 6300000000000 },
        { step: 165, mult: 500.0, cost: 6800000000000 },
        { step: 166, mult: 520.0, cost: 7500000000000 },
        { step: 167, mult: 540.0, cost: 8200000000000 },
        { step: 168, mult: 560.0, cost: 8900000000000 },
        { step: 169, mult: 580.0, cost: 9400000000000 },
        { step: 170, mult: 600.0, cost: 10000000000000 },
        { step: 171, mult: 620.0, cost: 11000000000000 },
        { step: 172, mult: 640.0, cost: 12000000000000 },
        { step: 173, mult: 660.0, cost: 13000000000000 },
        { step: 174, mult: 680.0, cost: 13700000000000 },
        { step: 175, mult: 700.0, cost: 14200000000000 },
        { step: 176, mult: 720.0, cost: 15000000000000 },
        { step: 177, mult: 740.0, cost: 16200000000000 },
        { step: 178, mult: 760.0, cost: 17600000000000 },
        { step: 179, mult: 780.0, cost: 19500000000000 },
        { step: 180, mult: 800.0, cost: 22000000000000 },
        { step: 181, mult: 820.0, cost: 25000000000000 },
        { step: 182, mult: 840.0, cost: 28000000000000 },
        { step: 183, mult: 860.0, cost: 32000000000000 },
        { step: 184, mult: 880.0, cost: 35000000000000 },
        { step: 185, mult: 900.0, cost: 39000000000000 },
        { step: 186, mult: 920.0, cost: 42000000000000 },
        { step: 187, mult: 940.0, cost: 47000000000000 },
        { step: 188, mult: 960.0, cost: 51000000000000 },
        { step: 189, mult: 980.0, cost: 56000000000000 },
        { step: 190, mult: 1000.0, cost: 60000000000000 },
        { step: 191, mult: 1020.0, cost: 67000000000000 },
        { step: 192, mult: 1040.0, cost: 73000000000000 },
        { step: 193, mult: 1060.0, cost: 80000000000000 },
        { step: 194, mult: 1080.0, cost: 86000000000000 },
        { step: 195, mult: 1100.0, cost: 94000000000000 },
        { step: 196, mult: 1120.0, cost: 105000000000000 },
        { step: 197, mult: 1140.0, cost: 120000000000000 },
        { step: 198, mult: 1160.0, cost: 145000000000000 },
        { step: 199, mult: 1180.0, cost: 180000000000000 },
        { step: 200, mult: 1200.0, cost: 210000000000000 },
        { step: 201, mult: 1220.0, cost: 260000000000000 },
        { step: 202, mult: 1240.0, cost: 330000000000000 },
        { step: 203, mult: 1260.0, cost: 410000000000000 },
        { step: 204, mult: 1280.0, cost: 560000000000000 },
        { step: 205, mult: 1300.0, cost: 820000000000000 },
        { step: 206, mult: 1320.0, cost: 1100000000000000 },
        { step: 207, mult: 1340.0, cost: 1600000000000000 },
        { step: 208, mult: 1360.0, cost: 2200000000000000 },
        { step: 209, mult: 1380.0, cost: 2900000000000000 },
        { step: 210, mult: 1400.0, cost: 3500000000000000 },
        { step: 211, mult: 1420.0, cost: 4200000000000000 },
        { step: 212, mult: 1440.0, cost: 5800000000000000 },
        { step: 213, mult: 1460.0, cost: 7000000000000000 },
        { step: 214, mult: 1480.0, cost: 8500000000000000 },
        { step: 215, mult: 1500.0, cost: 10000000000000000 },
        { step: 216, mult: 1520.0, cost: 12000000000000000 },
        { step: 217, mult: 1540.0, cost: 14500000000000000 },
        { step: 218, mult: 1560.0, cost: 16500000000000000 },
        { step: 219, mult: 1580.0, cost: 19000000000000000 },
        { step: 220, mult: 1600.0, cost: 21500000000000000 },
        { step: 221, mult: 1640.0, cost: 12700000000000000 },
        { step: 222, mult: 1680.0, cost: 13200000000000000 },
        { step: 223, mult: 1720.0, cost: 13900000000000000 },
        { step: 224, mult: 1760.0, cost: 14700000000000000 },
        { step: 225, mult: 1800.0, cost: 15500000000000000 },
        { step: 226, mult: 1840.0, cost: 16600000000000000 },
        { step: 227, mult: 1880.0, cost: 17100000000000000 },
        { step: 228, mult: 1920.0, cost: 17500000000000000 },
        { step: 229, mult: 1960.0, cost: 18200000000000000 },
        { step: 230, mult: 2000.0, cost: 19000000000000000 },
        { step: 231, mult: 2040.0, cost: 19300000000000000 },
        { step: 232, mult: 2080.0, cost: 19700000000000000 },
        { step: 233, mult: 2120.0, cost: 20300000000000000 },
        { step: 234, mult: 2160.0, cost: 20800000000000000 },
        { step: 235, mult: 2200.0, cost: 21500000000000000 },
        { step: 236, mult: 2240.0, cost: 22000000000000000 },
        { step: 237, mult: 2280.0, cost: 23400000000000000 },
        { step: 238, mult: 2320.0, cost: 24600000000000000 },
        { step: 239, mult: 2360.0, cost: 26200000000000000 },
        { step: 240, mult: 2400.0, cost: 28000000000000000 },
        { step: 241, mult: 2440.0, cost: 29500000000000000 },
        { step: 242, mult: 2480.0, cost: 31000000000000000 },
        { step: 243, mult: 2520.0, cost: 33000000000000000 },
        { step: 244, mult: 2560.0, cost: 35000000000000000 },
        { step: 245, mult: 2600.0, cost: 38000000000000000 },
        { step: 246, mult: 2640.0, cost: 40000000000000000 },
        { step: 247, mult: 2680.0, cost: 43000000000000000 },
        { step: 248, mult: 2720.0, cost: 46000000000000000 },
        { step: 249, mult: 2760.0, cost: 48000000000000000 },
        { step: 250, mult: 2800.0, cost: 50000000000000000 },
        { step: 251, mult: 2840.0, cost: 54000000000000000 },
        { step: 252, mult: 2880.0, cost: 58000000000000000 },
        { step: 253, mult: 2920.0, cost: 61000000000000000 },
        { step: 254, mult: 2960.0, cost: 64000000000000000 },
        { step: 255, mult: 3000.0, cost: 67000000000000000 },
        { step: 256, mult: 3040.0, cost: 71000000000000000 },
        { step: 257, mult: 3080.0, cost: 75000000000000000 },
        { step: 258, mult: 3120.0, cost: 78000000000000000 },
        { step: 259, mult: 3160.0, cost: 82000000000000000 },
        { step: 260, mult: 3200.0, cost: 85000000000000000 }
    ];

    const MAX_STEP = STAIRS_CONFIG.length; // 260 сходинок
    const ROOM_STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260];

    // Кімната 10 сходинки
    const ROOM_BASE_COST = 10;
    const ROOM_COST_SCALE = 1.1;
    const ROOM_FIRST_MULT = 1.5;
    const ROOM_MULT_STEP = 0.5;
    const BASE_LARP_PER_SEC = 1;

    // Кімната 20 сходинки (Сніжинки)
    const MAX_SNOWFLAKES = 20;
    const SNOW_BASE_SPAWN_SEC = 1.0;
    const SNOW_SPEED_STEP_SEC = 0.05;
    const SNOW_SPEED_MAX_LVL = 16;

    const SNOW_MULT_BASE_COST = 10;
    const SNOW_MULT_COST_SCALE = 1.1;

    const SNOW_SPEED_BASE_COST = 10;
    const SNOW_SPEED_COST_SCALE = 1.8;

    const SNOW_LARP_BASE_COST = 20;
    const SNOW_LARP_COST_SCALE = 1.15;
    const SNOW_LARP_FIRST_MULT = 1.2;
    const SNOW_LARP_MULT_STEP = 0.1;

    // Кімната 30 сходинки (Прибирання сміття)
    const MAX_TRASH_ITEMS = 10;
    const TRASH_BASE_SPAWN_SEC = 2.0;
    const TRASH_SPEED_STEP_SEC = 0.1;
    const TRASH_SPEED_MAX_LVL = 16;
    const TRASH_ICONS = ['🥤', '📦', '🥫', '🍌', '🗞️', '🧴', '🛍️', '🧃'];

    const TRASH_MULT_BASE_COST = 10;
    const TRASH_MULT_COST_SCALE = 1.15;

    const TRASH_SPEED_BASE_COST = 10;
    const TRASH_SPEED_COST_SCALE = 1.9;

    const TRASH_LARP_BASE_COST = 15;
    const TRASH_LARP_COST_SCALE = 1.18;
    const TRASH_LARP_FIRST_MULT = 1.2;
    const TRASH_LARP_MULT_STEP = 0.1;

    // Кімната 40 сходинки (Швидкість пересування та Офлайн-фарм)
    const SPEED_UPG_BASE_COST = 100;
    const SPEED_UPG_COST_SCALE = 1.2;
    const SPEED_UPG_STEP_PCT = 2; // +2% швидкості за рівень

    const OFFLINE_UPG_BASE_COST = 200;
    const OFFLINE_UPG_COST_SCALE = 1.25;
    const OFFLINE_UPG_STEP_PCT = 1; // +1% офлайн-заробітку за рівень
    const OFFLINE_UPG_MAX_LVL = 100;

    // Кімната 50 сходинки (Моб Бойова Квочка Ряба + Когут + Золотий Когут)
    const CHICKEN_MOB_NAME = 'Бойова Квочка Ряба';
    const CHICKEN_MAX_HP = 1000;
    const ROOSTER_MAX_HP = 100000;
    const CHICKEN_BASE_CLICK_DAMAGE = 10;
    const CHICKEN_BASE_FEATHER_DROP = 10;
    const CHICKEN_BASE_RESPAWN_SEC = 300; // 5 хвилин

    const FEATHER_MULT_BASE_COST = 3;
    const FEATHER_MULT_COST_SCALE = 1.3;
    const FEATHER_MULT_FIRST = 1.4;
    const FEATHER_MULT_STEP = 0.4;

    const FEATHER_LARP_BASE_COST = 5;
    const FEATHER_LARP_COST_SCALE = 1.35;
    const FEATHER_LARP_FIRST = 1.3;
    const FEATHER_LARP_STEP = 0.5;

    // Кімната 60 сходинки (Шанси золотих х10 та смарагдових х1000 сніжинок / сміття)
    const GOLD_SNOW_BASE_COST = 100000;
    const GOLD_SNOW_COST_SCALE = 1.25;
    const GOLD_SNOW_STEP_PCT = 1.0; // +1%
    const GOLD_SNOW_MAX_LVL = 100;

    const EMERALD_SNOW_BASE_COST = 5000000; // 5 млн
    const EMERALD_SNOW_COST_SCALE = 1.3;
    const EMERALD_SNOW_STEP_PCT = 0.01; // +0.01%
    const EMERALD_SNOW_MAX_LVL = 10000;

    const GOLD_TRASH_BASE_COST = 250000;
    const GOLD_TRASH_COST_SCALE = 1.27;
    const GOLD_TRASH_STEP_PCT = 1.0; // +1%
    const GOLD_TRASH_MAX_LVL = 100;

    const EMERALD_TRASH_BASE_COST = 10000000; // 10 млн
    const EMERALD_TRASH_COST_SCALE = 1.32;
    const EMERALD_TRASH_STEP_PCT = 0.01; // +0.01%
    const EMERALD_TRASH_MAX_LVL = 10000;

    // Кімната 70 сходинки (Об'єднання овочів та фруктів — Вітаміни)
    const MAX_MERGE_ITEMS = 20;
    const MERGE_SPAWN_SEC = 3.0;
    const MERGE_HIERARCHY = [
        { level: 1, icon: '🥒', name: 'Огірок' },
        { level: 2, icon: '🍅', name: 'Помідор' },
        { level: 3, icon: '🥕', name: 'Морква' },
        { level: 4, icon: '🫑', name: 'Перець' },
        { level: 5, icon: '🌽', name: 'Кукурудза' },
        { level: 6, icon: '🍆', name: 'Баклажан' },
        { level: 7, icon: '🥦', name: 'Броколі' },
        { level: 8, icon: '🍎', name: 'Яблуко' },
        { level: 9, icon: '🍐', name: 'Груша' },
        { level: 10, icon: '🍊', name: 'Апельсин' },
        { level: 11, icon: '🍌', name: 'Банан' },
        { level: 12, icon: '🍇', name: 'Виноград' },
        { level: 13, icon: '🍓', name: 'Полуниця' },
        { level: 14, icon: '🍑', name: 'Персик' },
        { level: 15, icon: '🍍', name: 'Ананас' },
        { level: 16, icon: '🍉', name: 'Кавун' },
        { level: 17, icon: '🥝', name: 'Ківі' },
        { level: 18, icon: '🍒', name: 'Черешня' },
        { level: 19, icon: '🐉', name: 'Драконів фрукт' },
        { level: 20, icon: '🥥', name: 'Кокос' },
        { level: 21, icon: '🥭', name: 'Манго' },
        { level: 22, icon: '🍋', name: 'Лимон' },
        { level: 23, icon: '🫐', name: 'Чорниця' },
        { level: 24, icon: '🍈', name: 'Диня' },
        { level: 25, icon: '🍍', name: 'Золотий ананас' }
    ];

    const VITAMIN_MULT_BASE_COST = 15;
    const VITAMIN_MULT_COST_SCALE = 1.12;
    const VITAMIN_MULT_FIRST = 1.5;
    const VITAMIN_MULT_STEP = 0.5;

    const MERGE_LV2_BASE_COST = 50;
    const MERGE_LV2_COST_SCALE = 1.9;
    const MERGE_LV2_STEP_PCT = 10; // +10%
    const MERGE_LV2_MAX_LVL = 10;

    const MERGE_LARP_BASE_COST = 20;
    const MERGE_LARP_COST_SCALE = 1.16;
    const MERGE_LARP_FIRST = 1.2;
    const MERGE_LARP_STEP = 0.2;

    // Кімната 80 сходинки (Сніжна буря)
    const STORM_BASE_DURATION_MIN = 2.0; // 2 хв
    const STORM_DURATION_STEP_MIN = 0.1; // +0.1 хв
    const STORM_DURATION_BASE_COST = 2000000; // 2 млн
    const STORM_DURATION_COST_SCALE = 1.6;

    const STORM_BASE_COOLDOWN_HR = 6.0; // 6 годин
    const STORM_COOLDOWN_STEP_HR = 0.1; // -0.1 год
    const STORM_COOLDOWN_BASE_COST = 15000000; // 15 млн
    const STORM_COOLDOWN_COST_SCALE = 1.7;
    const STORM_COOLDOWN_MAX_LVL = 55; // мінімальна перезарядка 0.5 год

    const STORM_BASE_SPAWN_SEC = 0.08; // 0.08 сек
    const STORM_SPAWN_STEP_SEC = 0.005; // -0.005 сек
    const STORM_SPAWN_BASE_COST = 50000000; // 50 млн
    const STORM_SPAWN_COST_SCALE = 2.4;
    const STORM_SPAWN_MAX_LVL = 10;

    // Кімната 90 сходинки (Прокачки мобів для 50 та 150 сходинок)
    const MOB_DMG_BASE_COST = 1000000; // 1 млн
    const MOB_DMG_COST_SCALE = 1.32;
    const MOB_DMG_MAX_LVL = 90;

    const MOB_SPAWN_BASE_COST = 2000000; // 2 млн
    const MOB_SPAWN_COST_SCALE = 1.38;
    const MOB_SPAWN_MAX_LVL = 60;

    // Кімната 110 сходинки (Прибиральник сміття для 30 кімнати)
    const CLEANER_BASE_DURATION_MIN = 5.0; // 5 хвилин
    const CLEANER_DURATION_STEP_MIN = 0.1; // +0.1 хв
    const CLEANER_COOLDOWN_HR = 8.0; // раз на 8 годин
    const CLEANER_DURATION_BASE_COST = 300000000; // 300 млн ларпів
    const CLEANER_DURATION_COST_SCALE = 1.25;

    // Кімната 120 сходинки (Буріння вниз — Камінь та 4 знаряддя)
    const DRILL1_BASE_STONE = 10;
    const DRILL1_BASE_CD_SEC = 4.0;
    const DRILL1_CD_STEP_SEC = 0.1;
    const DRILL1_CD_BASE_COST = 1000000000; // 1б ларп
    const DRILL1_CD_COST_SCALE = 2.0;
    const DRILL1_CD_MAX_LVL = 20;

    const DRILL2_UNLOCK_STONE = 5000;
    const DRILL2_BASE_STONE = 750;
    const DRILL2_BASE_CD_MIN = 8.0; // 8 хв
    const DRILL2_CD_STEP_MIN = 0.2; // -0.2 хв
    const DRILL2_CD_BASE_COST = 100000000000; // 100б ларп
    const DRILL2_CD_COST_SCALE = 2.0;
    const DRILL2_CD_MAX_LVL = 20;

    const DRILL3_BASE_CD_MIN = 40.0; // 40 хв
    const DRILL4_BASE_CD_HR = 4.0; // 4 години
    // КД 3-го та 4-го знарядь: -2.5% від базового КД за рівень, максимум 20 рівнів.
    const DRILL3_CD_BASE_COST = 10000000000000; // 10T ларпів
    const DRILL4_CD_BASE_COST = 1000000000000000; // 1Qa ларпів
    const DRILL34_CD_COST_SCALE = 2;
    const DRILL34_CD_REDUCTION_PER_LVL = 0.025;
    const DRILL34_CD_MAX_LVL = 20;

    const STONE_MULT_BASE_COST = 50;
    const STONE_MULT_COST_SCALE = 1.15;

    const STONE_LARP_BASE_COST = 25;
    const STONE_LARP_COST_SCALE = 1.22;

    // Кімната 130 сходинки (Телепортер)
    const TELEPORT_BASE_DURATION_MIN = 15.0; // 15 хв
    const TELEPORT_DURATION_STEP_MIN = 0.5; // +0.5 хв
    const TELEPORT_DURATION_BASE_COST = 2000000000; // 2б ларп
    const TELEPORT_DURATION_COST_SCALE = 1.3;

    const TELEPORT_BASE_COOLDOWN_HR = 16.0; // 16 годин
    const TELEPORT_COOLDOWN_STEP_HR = 0.1; // -0.1 год
    const TELEPORT_COOLDOWN_BASE_COST = 10000000000; // 10б ларп
    const TELEPORT_COOLDOWN_COST_SCALE = 1.25;
    const TELEPORT_COOLDOWN_MAX_LVL = 100;

    const TELEPORT_BASE_TRAVEL_SEC = 7; // 7 сек
    const TELEPORT_TRAVEL_STEP_SEC = 1; // -1 сек
    const TELEPORT_TRAVEL_BASE_COST = 80000000000; // 80б ларп
    const TELEPORT_TRAVEL_COST_SCALE = 2.7;
    const TELEPORT_TRAVEL_MAX_LVL = 5;

    // Кімната 140 сходинки (Обмін сніжинок -> Вогняні сніжинки)
    const SNOW_TO_FIRE_SNOW_RATE = 100000; // 100 тисяч сніжинок = 1 вогняна сніжинка
    const SNOW_EXCHANGE_PCT = 0.10; // 10% від усіх поточних сніжинок за один клік
    const FIRE_SNOW_MULT_BASE_COST = 10; // 10, 30, 60, 100, 150... (+10*рівень)
    const FIRE_SNOW_SNOW_BOOST_BASE_COST = 25; // 25, 75, 150, 250, 375... (+25*рівень)
    const FIRE_SNOW_LARP_BASE_COST = 25; // 25, 75, 150, 250, 375... (+25*рівень)

    // Кімната 150 сходинки (Бос Орангутанг — Голови орангутанга)
    const ORANGUTAN_MOB_NAME = 'Орангутанг';
    const ORANGUTAN_MAX_HP = 100000;
    const ORANGUTAN_BASE_RESPAWN_SEC = 48 * 3600; // 48 годин
    const ORANGUTAN_BTN_SPAWN_SEC = 2.0; // кнопочки навколо кожні 2 сек
    const MAX_ORANGUTAN_BTNS = 6;
    const ORANGUTAN_BOMB_BASE_COST = 250; // 250 вогняних сніжинок
    const ORANGUTAN_BOMB_COST_STEP = 25; // -25 вогняних сніжинок за рівень
    const ORANGUTAN_BOMB_MAX_LVL = 6; // максимум 6 рівень
    const ORANGUTAN_BOMB_COOLDOWN_SEC = 600; // кожні 10 хвилин
    const ORANGUTAN_BOMB_DMG_MULT = 325; // шкода 90 кімнати * 150

    // Кімната 160 сходинки (Когут та Золотий Когут для 50 кімнати)
    const ROOSTER_CHANCE_BASE_COST = 1e12; // 1T ларпів
    const ROOSTER_CHANCE_COST_SCALE = 1.2;
    const ROOSTER_CHANCE_MAX_LVL = 100;

    const GOLDEN_ROOSTER_CHANCE_BASE_COST = 5e14; // 500T ларпів
    const GOLDEN_ROOSTER_CHANCE_COST_SCALE = 1.25;
    const GOLDEN_ROOSTER_CHANCE_MAX_LVL = 100;
    const GOLDEN_ROOSTER_REQUIRED_KILLS = 3; // умова: вбити 3 когута


    // ==========================================================
    // НОВІ КІМНАТИ 170–220. Назви титулів і риб змінюються тут.
    // ==========================================================
    const TITLE_CONFIG = [
        { id: 'pathfinder', name: 'Мандрівник', icon: '🧭', chance: 54.993725, mult: 1.05 },
        { id: 'snow_whisper', name: 'Шепіт Снігу', icon: '❄️', chance: 35, mult: 1.10 },
        { id: 'larp_keeper', name: 'Хранитель Ларпів', icon: '👑', chance: 6, mult: 1.20 },
        { id: 'arcane_spark', name: 'Магічна Іскра', icon: '✨', chance: 2, mult: 1.30 },
        { id: 'wind_walker', name: 'Хода Вітру', icon: '🌬️', chance: 0.8, mult: 1.40 },
        { id: 'stair_master', name: 'Володар Сходів', icon: '🪜', chance: 0.6, mult: 1.50 },
        { id: 'storm_caller', name: 'Закликач Бурі', icon: '🌩️', chance: 0.4, mult: 1.70 },
        { id: 'crystal_soul', name: 'Кришталева Душа', icon: '💎', chance: 0.15, mult: 1.90 },
        { id: 'void_emperor', name: 'Імператор Порожнечі', icon: '🌌', chance: 0.04, mult: 2.40 },
        { id: 'eternal', name: 'Вічний', icon: '♾️', chance: 0.008, mult: 3.00 },
        { id: 'primordial', name: 'Первісний', icon: '☄️', chance: 0.0016, mult: 3.80 },
        { id: 'creator', name: 'Творець Світів', icon: '🌠', chance: 0.0004, mult: 5.20 },
        { id: 'astral_messenger', name: 'Посланець Космосу', icon: '🪐', chance: 0.004, mult: 3.40 },
        { id: 'time_warden', name: 'Хранитель Часу', icon: '⏳', chance: 0.001, mult: 4.20 },
        { id: 'dimension_archon', name: 'Архонт Вимірів', icon: '🌀', chance: 0.0006, mult: 4.60 },
        { id: 'reality_weaver', name: 'Ткач Реальності', icon: '🧵', chance: 0.0003, mult: 5.50 },
        { id: 'eternal_watcher', name: 'Вічний Спостерігач', icon: '👁️', chance: 0.0002, mult: 5.80 },
        { id: 'galaxy_lord', name: 'Повелитель Галактик', icon: '🌌', chance: 0.00008, mult: 6.60 },
        { id: 'universe_architect', name: 'Архітектор Всесвіту', icon: '🏛️', chance: 0.00005, mult: 7.20 },
        { id: 'primordial_essence', name: 'Первісна Сутність', icon: '🔮', chance: 0.00002, mult: 8.00 },
        { id: 'beyond_all', name: 'Той, Хто Понад Усім', icon: '🌠', chance: 0.000015, mult: 9.00 },
        { id: 'absolute', name: 'Абсолют', icon: '🔱', chance: 0.00001, mult: 10.00 }
    ];
    // Для відображення: від найчастішого титулу до найрідкіснішого.
    // Порядок базової конфігурації та логіка випадіння не змінюються.
    const TITLE_CONFIG_BY_CHANCE = [...TITLE_CONFIG].sort((a, b) => b.chance - a.chance);
    const TITLE_OPEN_COST = 80000000000; // 80B ларпів
    const TITLE_OPEN_BASE_SEC = 1;
    const TITLE_UPGRADE_BASE_COST = 10000000000000; // 10T
    const TITLE_UPGRADE_COST_SCALE = 4;
    const TITLE_UPGRADE_MAX_LVL = 6;

    const RECYCLE_TRASH_COST = 1000000;
    const RECYCLE_FIRE_SNOW_COST = 1000;
    const RECYCLE_MATERIAL_GAIN = 10;
    const RECYCLE_COOLDOWN_MS = 20000;

    const CRAFT_RECIPES = [
        { id: 'rubberAccelerators', name: 'Гумові прискорювачі', icon: '🥾', materialCost: 30, craftSec: 2 * 3600, desc: 'Постійно прискорюють рух сходами у x1.4', effect: 'step x1.4' },
        { id: 'drillInstallation', name: 'Бурова установка', icon: '🚜', materialCost: 75, craftSec: 4 * 3600, desc: 'Знаряддя для 120 кімнати: 2 000 каменю × множник, КД 40 хв', effect: '2000 stone / 40 min' },
        { id: 'windBoots', name: 'Капці Вітряного Вихору', icon: '🌪️', materialCost: 150, craftSec: 8 * 3600, requires: ['rubberAccelerators'], desc: 'Замінюють ефект Гумових прискорювачів: постійне прискорення руху сходами у x2', effect: 'step x2' },
        { id: 'giantDeepDrill', name: 'Глибинний бур-гігант', icon: '🛠️', materialCost: 500, craftSec: 10 * 3600, desc: 'Знаряддя для 120 кімнати: 5 000 каменю × множник, КД 4 год', effect: '5000 stone / 4 hr' }
    ];

    const MAGIC_PARTICLE_MAX = 3;
    const MAGIC_SPAWN_INTERVALS = [
        { min: 80, sec: 0.1 }, { min: 70, sec: 0.15 }, { min: 60, sec: 0.2 },
        { min: 50, sec: 0.25 }, { min: 40, sec: 0.3 }, { min: 30, sec: 0.35 },
        { min: 25, sec: 0.4 }, { min: 20, sec: 0.45 }, { min: 18, sec: 0.5 },
        { min: 16, sec: 0.55 }, { min: 14, sec: 0.6 }, { min: 12, sec: 0.7 },
        { min: 10, sec: 0.8 }, { min: 8, sec: 1.0 }, { min: 7, sec: 1.2 },
        { min: 6, sec: 1.4 }, { min: 5, sec: 1.6 }, { min: 4, sec: 1.8 },
        { min: 3, sec: 2.0 }, { min: 2, sec: 2.5 }, { min: 1, sec: 4.0 },
        { min: 0, sec: 10.0 }
    ];
    const MAGIC_MULT_BASE_COST = 150;
    const MAGIC_LARP_BASE_COST = 1000;

    const POTION_EFFECT_DURATION_SEC = 45 * 60;
    const POTION_LEVEL_THRESHOLDS = [0, 0, 2, 6, 15, 30, 50, 75, 100];
    const POTION_CONFIG = [
        { id: 'larp', name: 'Множник ларпів', icon: '👾', cost: 12000, brewSec: 600, requiredLvl: 1, effectKey: 'larp', mult: 2, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x2 ларпи на 45 хв' },
        { id: 'snow', name: 'Множник сніжинок', icon: '❄️', cost: 14000, brewSec: 600, requiredLvl: 2, effectKey: 'snow', mult: 1.5, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x1.5 сніжинки на 45 хв' },
        { id: 'trash', name: 'Множник сміття', icon: '🗑️', cost: 16000, brewSec: 600, requiredLvl: 3, effectKey: 'trash', mult: 1.5, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x1.5 сміття на 45 хв' },
        { id: 'magicConcentration', name: 'Концентрація магії', icon: '🔮', cost: 18000, brewSec: 600, requiredLvl: 3, effectKey: 'magicConcentration', mult: 2, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'Відновлення концентрації магії x2 на 45 хв' },
        { id: 'runner', name: 'Бігун', icon: '🏃', cost: 22000, brewSec: 600, requiredLvl: 4, effectKey: 'runner', mult: 2, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x2 швидкість сходами на 45 хв' },
        { id: 'feather', name: 'Множник пір’я', icon: '🪶', cost: 24000, brewSec: 600, requiredLvl: 5, effectKey: 'feather', mult: 1.5, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x1.5 пір’я на 45 хв' },
        { id: 'highestStep', name: 'Концентрація', icon: '🪜', cost: 28000, brewSec: 600, requiredLvl: 6, effectKey: 'highestStep', mult: 1, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'Дохід за найвищою відкритою сходинкою на 45 хв' },
        { id: 'vitamins', name: 'Множник вітамінів', icon: '💊', cost: 32000, brewSec: 600, requiredLvl: 7, effectKey: 'vitamins', mult: 1.5, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x1.5 вітаміни на 45 хв' },
        { id: 'fish', name: 'Множник риби', icon: '🐟', cost: 38000, brewSec: 600, requiredLvl: 8, effectKey: 'fish', mult: 1.5, durationSec: POTION_EFFECT_DURATION_SEC, effectText: 'x1.5 риби на 45 хв' }
    ];

    const ACHIEVEMENT_CONFIG = [
        { id: 'snow', name: 'Сніг', icon: '❄️', stat: 'totalSnow', tiers: [{ value: 250000000, mult: 1.1 }, { value: 1000000000, mult: 1.2 }, { value: 5000000000, mult: 1.3 }] },
        { id: 'trash', name: 'Сміття', icon: '🗑️', stat: 'totalTrash', tiers: [{ value: 25000000, mult: 1.1 }, { value: 100000000, mult: 1.2 }, { value: 500000000, mult: 1.3 }] },
        { id: 'feathers', name: 'Пір’я', icon: '🪶', stat: 'totalFeathers', tiers: [{ value: 25000, mult: 1.1 }, { value: 200000, mult: 1.2 }, { value: 1000000, mult: 1.3 }] },
        { id: 'vitamins', name: 'Вітаміни', icon: '💊', stat: 'totalVitamins', tiers: [{ value: 500000, mult: 1.1 }, { value: 2000000, mult: 1.2 }, { value: 10000000, mult: 1.3 }] },
        { id: 'stone', name: 'Камінь', icon: '🪨', stat: 'totalStone', tiers: [{ value: 10000000, mult: 1.1 }, { value: 40000000, mult: 1.2 }, { value: 150000000, mult: 1.3 }] },
        { id: 'orangutanHeads', name: 'Голови орангутанга', icon: '🦧', stat: 'totalOrangutanHeads', tiers: [{ value: 5, mult: 1.1 }, { value: 25, mult: 1.2 }, { value: 100, mult: 1.3 }] },
        { id: 'titles', name: 'Відкриті титули', icon: '🎖️', stat: 'titleOpenedTotal', tiers: [{ value: 30000, mult: 1.1 }, { value: 200000, mult: 1.2 }, { value: 1000000, mult: 1.3 }] },
        { id: 'magic', name: 'Добута магія', icon: '✨', stat: 'totalMagic', tiers: [{ value: 2000000, mult: 1.1 }, { value: 8000000, mult: 1.2 }, { value: 20000000, mult: 1.3 }] },
        { id: 'fish', name: 'Добута риба', icon: '🐟', stat: 'totalFish', tiers: [{ value: 150000, mult: 1.1 }, { value: 500000, mult: 1.2 }, { value: 1500000, mult: 1.3 }] }
    ];

    const FISH_CONFIG = [
        { id: 'silverCarp', name: 'Сріблястий карась', icon: '🐟', chance: 50, amount: 3 },
        { id: 'riverTrout', name: 'Річкова форель', icon: '🐠', chance: 30, amount: 4 },
        { id: 'goldenCarp', name: 'Золотий короп', icon: '🐡', chance: 10, amount: 10 },
        { id: 'blueCatfish', name: 'Блакитний сом', icon: '🐟', chance: 5, amount: 18 },
        { id: 'moonPike', name: 'Місячна щука', icon: '🐠', chance: 3, amount: 28 },
        { id: 'crystalSturgeon', name: 'Кришталевий осетер', icon: '🐟', chance: 1.5, amount: 52 },
        { id: 'rubyPiranha', name: 'Рубінова піранья', icon: '🐡', chance: 0.3, amount: 220 },
        { id: 'royalSalmon', name: 'Королівський лосось', icon: '🐠', chance: 0.15, amount: 390 },
        { id: 'dragonEel', name: 'Драконячий вугор', icon: '🐉', chance: 0.02, amount: 2700 },
        { id: 'phantomTuna', name: 'Примарний тунець', icon: '🫧', chance: 0.015, amount: 3400 },
        { id: 'starMarlin', name: 'Зоряний марлін', icon: '🌟', chance: 0.01, amount: 4400 },
        { id: 'ancientLeviathan', name: 'Древній левіафан', icon: '🐲', chance: 0.005, amount: 8000 }
    ];
    const FISH_MULT_BASE_COST = 100;
    const FISH_LARP_BASE_COST = 2500;

    // Геометрія візуальних сходинок (підтримує всі 220 сходинок)
    const ROW_HEIGHT = 44;
    const STEP_BAR_PX = 42;
    const STEP_BASE_PX = 14;
    const STEP_INDENT_PCT_PER_LEVEL = 0.19;

    let moduleState = null;
    let isAuraLarpModeActive = false;
    let activeLarpSubTab = 'stairs'; // 'stairs' | 'room' | 'multipliers' | 'leaderboard'
    let activeRoomStep = 10;
    let activeLeaderboardType = 'highestStep'; // 'highestStep' | 'larpPerSec' | 'totalLarp'

    let lastLarpTickTime = Date.now();
    let rafId = null;
    let lastLeaderboardSyncMs = 0;
    let lastNormalTabId = 'clicker';
    let headerObserver = null;
    let isUpdatingHeaderInternally = false;
    let lastHeaderSnapshot = {
        active: null,
        larpVal: '',
        cpsVal: '',
        roomIcon: '',
        roomVal: '',
        roomSub: '',
        roomColor: ''
    };

    // Стан зони сніжинок (20 сходинка)
    let activeSnowflakes = []; // [{ id, xPct, yPct, rarity }]
    let nextSnowflakeId = 1;
    let snowSpawnAccumSec = 0;
    let isPointerSwipingSnow = false;

    // Тимчасові об’єкти нових зон (частинки магії не зберігаються після виходу).
    let activeMagicParticles = [];
    let nextMagicParticleId = 1;
    let magicSpawnAccumSec = 0;
    let isPointerCollectingMagic = false;
    let titleInventoryVisible = false;
    let fishIndexVisible = false;

    // Стан зони прибирання сміття (30 сходинка)
    let activeTrashItems = []; // [{ id, xPct, yPct, icon, rarity }]
    let nextTrashId = 1;
    let trashSpawnAccumSec = 0;
    let draggingTrashId = null;

    // Стан зони об'єднання овочів/фруктів (70 сходинка)
    let activeMergeItems = []; // [{ id, xPct, yPct, level }]
    let nextMergeId = 1;
    let mergeSpawnAccumSec = 0;
    let draggingMergeId = null;

    // Стан кнопочок навколо боса Орангутанга (150 сходинка)
    let activeOrangutanButtons = []; // [{ id, xPct, yPct }]
    let nextOrangutanBtnId = 1;
    let orangutanBtnSpawnAccumSec = 0;

    // Глобальний час та стан інтернету
    let isGlobalTimeVerified = false;
    let globalTimeOffsetMs = 0;
    let isCheckingGlobalTime = false;
    let noInternetError = false;
    let offlineRewardReport = null; // { elapsedSec, earnedOffline, offlinePct }

    // ------------------------------------------
    // ДОСТУП ДО ГОЛОВНОГО СТАНУ ГРИ ТА ЗБЕРЕЖЕННЯ
    // ------------------------------------------
    function isMainGameReady() {
        if (window.isMainGameLoaded === true) return true;
        try {
            if (typeof state !== 'undefined' && state && (state.playerId || state.nickname)) {
                return true;
            }
        } catch (e) {}
        return Boolean(window.state && (window.state.playerId || window.state.nickname));
    }

    function getRootState() {
        try {
            if (typeof state !== 'undefined' && state && typeof state === 'object') {
                return state;
            }
        } catch (e) {}

        if (typeof window.state !== 'object' || !window.state) {
            window.state = {};
        }
        return window.state;
    }

    function getDefaultModuleState() {
        return {
            larp: 0,
            totalLarp: 0,
            currentStep: 1,
            maxUnlockedStep: 1,
            highestStep: 1,
            targetStep: 1,
            moveProgressSec: 0,
            // Кімната 10
            roomMultLvl: 0,
            // Кімната 20 (Сніжинки)
            snow: 0,
            totalSnow: 0,
            snowMultLvl: 0,
            snowSpeedLvl: 0,
            snowLarpMultLvl: 0,
            // Кімната 30 (Сміття)
            trash: 0,
            totalTrash: 0,
            trashMultLvl: 0,
            trashSpeedLvl: 0,
            trashLarpMultLvl: 0,
            // Кімната 40 (Швидкість та Офлайн)
            stepSpeedLvl: 0,
            offlineLarpLvl: 0,
            // Кімната 50 (Курочка, Когут, Золотий Когут та Пір'я)
            feathers: 0,
            totalFeathers: 0,
            featherMultLvl: 0,
            featherLarpMultLvl: 0,
            chickenHp: CHICKEN_MAX_HP,
            chickenRespawnEndMs: null,
            room50MobType: 'chicken', // 'chicken' | 'rooster' | 'golden_rooster'
            roostersKilled: 0,
            goldenRoostersKilled: 0,
            orangutanKills: 0,
            // Кімната 60 (Шанси золотих і смарагдових сніжинок та сміття)
            goldSnowLvl: 0,
            emeraldSnowLvl: 0,
            goldTrashLvl: 0,
            emeraldTrashLvl: 0,
            // Кімната 70 (Об'єднання овочів та фруктів — Вітаміни)
            vitamins: 0,
            totalVitamins: 0,
            vitaminMultLvl: 0,
            mergeLv2ChanceLvl: 0,
            mergeLarpMultLvl: 0,
            savedMergeItems: [],
            // Кімната 80 (Сніжна буря) + Кімната 90 (Прокачки мобів)
            stormDurationLvl: 0,
            stormCooldownLvl: 0,
            stormSpeedLvl: 0,
            stormActiveEndMs: null,
            stormCooldownEndMs: null,
            mobDamageLvl: 0,
            mobRespawnLvl: 0,
            // Кімната 110 (Прибиральник)
            cleanerDurationLvl: 0,
            cleanerActiveEndMs: null,
            cleanerCooldownEndMs: null,
            // Кімната 120 (Буріння вниз — Камінь)
            stone: 0,
            totalStone: 0,
            drillDepthMeters: 0,
            stoneMultLvl: 0,
            stoneLarpMultLvl: 0,
            drill1CdLvl: 0,
            drill1ReadyAtMs: null,
            drill2Unlocked: false,
            drill2CdLvl: 0,
            drill2ReadyAtMs: null,
            drill3Unlocked: false,
            drill3CdLvl: 0,
            drill3ReadyAtMs: null,
            drill4Unlocked: false,
            drill4CdLvl: 0,
            drill4ReadyAtMs: null,
            // Кімната 130 (Телепортер)
            teleportDurationLvl: 0,
            teleportCooldownLvl: 0,
            teleportTravelLvl: 0,
            teleportActiveEndMs: null,
            teleportCooldownEndMs: null,
            teleportingToStep: null,
            teleportArrivalEndMs: null,
            // Кімната 140 (Вогняні сніжинки)
            fireSnow: 0,
            totalFireSnow: 0,
            fireSnowMultLvl: 0,
            fireSnowSnowBoostLvl: 0,
            fireSnowLarpLvl: 0,
            // Кімната 150 (Бос Орангутанг)
            orangutanHeads: 0,
            totalOrangutanHeads: 0,
            orangutanHp: ORANGUTAN_MAX_HP,
            orangutanRespawnEndMs: null,
            orangutanBombCooldownEndMs: null,
            orangutanHeadMultLvl: 0,
            orangutanBombCostLvl: 0,
            orangutanLarpLvl: 0,
            // Кімната 160 (Когут та Золотий Когут)
            roosterChanceLvl: 0,
            goldenRoosterChanceLvl: 0,
            // Кімната 170 — титули
            titleCounts: {},
            activeTitleId: null,
            titleUpgradeLvl: 0,
            titleAutoOpen: false,
            titleOpenRemainingSec: 0,
            pendingTitleId: null,
            titleOpenedTotal: 0,
            // Кімната 180 — перероблений матеріал і крафт
            recycledMaterial: 0,
            totalRecycledMaterial: 0,
            recycleCooldownEndMs: null,
            craftingItemId: null,
            craftingEndMs: null,
            craftingDurationSec: null,
            ownedCrafts: { rubberAccelerators: false, drillInstallation: false, windBoots: false, giantDeepDrill: false },
            // Кімната 190 — магія
            magic: 0,
            totalMagic: 0,
            magicConcentration: 100,
            magicMultLvl: 0,
            magicLarpLvl: 0,
            // Кімната 200 — зіллєваріння
            potionBrewId: null,
            potionBrewEndMs: null,
            potionBrewDurationSec: null,
            potionBrewQueue: [], // оплачені зілля, що очікують своєї черги
            potionInventory: {},
            potionsBrewedTotal: 0,
            potionEffects: { larp: 0, snow: 0, trash: 0, magicConcentration: 0, runner: 0, feather: 0, highestStep: 0, vitamins: 0, fish: 0 },
            // Кімната 220 — риболовля
            fish: 0,
            totalFish: 0,
            fishMultLvl: 0,
            fishLarpLvl: 0,
            fishConcentration: 100,
            fishIndex: {}, // id виду -> кількість разів, коли його спіймано
            fishingPhase: 'idle',
            fishBiteAtMs: null,
            fishBiteEndMs: null,
            lastFishMessage: '',
            // Нові знаряддя для кімнати 120
            drill3ReadyAtMs: null,
            drill4ReadyAtMs: null,
            // Збереження сесії
            lastGlobalTime: null,
            wasActive: false,
            savedSubTab: 'stairs',
            savedRoomStep: 10
        };
    }

    function getRoom50MobConfig(mobType) {
        if (mobType === 'golden_rooster') {
            return {
                type: 'golden_rooster',
                name: 'Золотий Когут',
                icon: '🐓✨',
                maxHp: ROOSTER_MAX_HP,
                featherBonusMult: 250,
                btnClass: 'golden-rooster'
            };
        }
        if (mobType === 'rooster') {
            return {
                type: 'rooster',
                name: 'Когут',
                icon: '🐓',
                maxHp: ROOSTER_MAX_HP,
                featherBonusMult: 25,
                btnClass: 'rooster'
            };
        }
        return {
            type: 'chicken',
            name: CHICKEN_MOB_NAME,
            icon: '🐔',
            maxHp: CHICKEN_MAX_HP,
            featherBonusMult: 1,
            btnClass: ''
        };
    }


    function sanitizeAdvancedRoomState(s) {
        const nonNegative = (key, fallback = 0) => {
            const value = Number(s[key]);
            s[key] = Number.isFinite(value) && value >= 0 ? value : fallback;
        };
        // Старі налаштування множників ніку «Ларцу» більше не використовуються.
        delete s.lartsuCurrencyMultipliers;
        nonNegative('titleUpgradeLvl');
        s.titleUpgradeLvl = Math.min(TITLE_UPGRADE_MAX_LVL, Math.floor(s.titleUpgradeLvl));
        nonNegative('titleOpenRemainingSec');
        nonNegative('titleOpenedTotal');
        nonNegative('recycledMaterial');
        nonNegative('totalRecycledMaterial', Number(s.recycledMaterial) || 0);
        if (s.totalRecycledMaterial < s.recycledMaterial) s.totalRecycledMaterial = s.recycledMaterial;
        nonNegative('magic');
        nonNegative('totalMagic');
        nonNegative('magicMultLvl');
        nonNegative('magicLarpLvl');
        nonNegative('potionsBrewedTotal');
        nonNegative('fish');
        nonNegative('totalFish');
        nonNegative('fishMultLvl');
        nonNegative('fishLarpLvl');
        s.fishIndex = s.fishIndex && typeof s.fishIndex === 'object' && !Array.isArray(s.fishIndex) ? s.fishIndex : {};
        Object.keys(s.fishIndex).forEach(id => {
            const count = Math.floor(Number(s.fishIndex[id]) || 0);
            if (!FISH_CONFIG.some(fish => fish.id === id) || count <= 0) delete s.fishIndex[id];
            else s.fishIndex[id] = count;
        });
        s.magicConcentration = Math.min(100, Math.max(0, Number.isFinite(Number(s.magicConcentration)) ? Number(s.magicConcentration) : 100));
        s.fishConcentration = Math.min(100, Math.max(0, Number.isFinite(Number(s.fishConcentration)) ? Number(s.fishConcentration) : 100));

        s.titleCounts = s.titleCounts && typeof s.titleCounts === 'object' && !Array.isArray(s.titleCounts) ? s.titleCounts : {};
        Object.keys(s.titleCounts).forEach(id => {
            const count = Math.floor(Number(s.titleCounts[id]) || 0);
            if (!TITLE_CONFIG.some(t => t.id === id) || count <= 0) delete s.titleCounts[id];
            else s.titleCounts[id] = count;
        });
        // Автоматично екіпіруємо найкращий за множником титул з усіх наявних.
        const bestOwnedTitle = TITLE_CONFIG.reduce((best, title) => {
            if ((s.titleCounts[title.id] || 0) <= 0) return best;
            return !best || title.mult > best.mult ? title : best;
        }, null);
        s.activeTitleId = bestOwnedTitle ? bestOwnedTitle.id : null;
        if (!TITLE_CONFIG.some(t => t.id === s.pendingTitleId)) s.pendingTitleId = null;
        s.titleAutoOpen = Boolean(s.titleAutoOpen);

        s.ownedCrafts = s.ownedCrafts && typeof s.ownedCrafts === 'object' ? s.ownedCrafts : {};
        CRAFT_RECIPES.forEach(r => { s.ownedCrafts[r.id] = Boolean(s.ownedCrafts[r.id]); });
        if (!CRAFT_RECIPES.some(r => r.id === s.craftingItemId)) s.craftingItemId = null;
        for (const key of ['recycleCooldownEndMs', 'craftingEndMs', 'drill3ReadyAtMs', 'drill4ReadyAtMs']) {
            const value = Number(s[key]);
            s[key] = Number.isFinite(value) && value > 0 ? value : null;
        }
        if (!s.craftingItemId) {
            s.craftingEndMs = null;
            s.craftingDurationSec = null;
        } else {
            const savedCraftDuration = Number(s.craftingDurationSec);
            const activeRecipe = CRAFT_RECIPES.find(r => r.id === s.craftingItemId);
            s.craftingDurationSec = Number.isFinite(savedCraftDuration) && savedCraftDuration > 0
                ? savedCraftDuration
                : (activeRecipe ? activeRecipe.craftSec : null);
        }

        s.potionInventory = s.potionInventory && typeof s.potionInventory === 'object' ? s.potionInventory : {};
        POTION_CONFIG.forEach(p => { s.potionInventory[p.id] = Math.max(0, Math.floor(Number(s.potionInventory[p.id]) || 0)); });
        s.potionBrewQueue = Array.isArray(s.potionBrewQueue)
            ? s.potionBrewQueue.filter(id => POTION_CONFIG.some(p => p.id === id)).slice(0, 7)
            : [];
        if (!POTION_CONFIG.some(p => p.id === s.potionBrewId)) s.potionBrewId = null;
        const brewEnd = Number(s.potionBrewEndMs);
        s.potionBrewEndMs = s.potionBrewId && Number.isFinite(brewEnd) && brewEnd > 0 ? brewEnd : null;
        if (!s.potionBrewId) {
            s.potionBrewEndMs = null;
            s.potionBrewDurationSec = null;
        } else {
            const savedBrewDuration = Number(s.potionBrewDurationSec);
            const activePotion = POTION_CONFIG.find(p => p.id === s.potionBrewId);
            s.potionBrewDurationSec = Number.isFinite(savedBrewDuration) && savedBrewDuration > 0
                ? savedBrewDuration
                : (activePotion ? activePotion.brewSec : null);
        }
        s.potionEffects = s.potionEffects && typeof s.potionEffects === 'object' ? s.potionEffects : {};
        ['larp', 'snow', 'trash', 'magicConcentration', 'runner', 'feather', 'highestStep', 'vitamins', 'fish'].forEach(key => {
            // Обмежуємо старі активні ефекти новою спільною тривалістю 45 хв.
            s.potionEffects[key] = Math.min(POTION_EFFECT_DURATION_SEC, Math.max(0, Number(s.potionEffects[key]) || 0));
        });

        if (!['idle', 'waiting', 'bite'].includes(s.fishingPhase)) s.fishingPhase = 'idle';
        for (const key of ['fishBiteAtMs', 'fishBiteEndMs']) {
            const value = Number(s[key]);
            s[key] = Number.isFinite(value) && value > 0 ? value : null;
        }
        if (s.fishingPhase === 'idle') { s.fishBiteAtMs = null; s.fishBiteEndMs = null; }
        if (s.fishingPhase === 'waiting' && !s.fishBiteAtMs) s.fishingPhase = 'idle';
        if (s.fishingPhase === 'bite' && !s.fishBiteEndMs) s.fishingPhase = 'idle';
        if (typeof s.lastFishMessage !== 'string') s.lastFishMessage = '';
        // Старі збереження могли містити діапазон очікування — тепер час клювання прихований.
        if (s.fishingPhase === 'waiting') s.lastFishMessage = 'Поплавок на воді… Чекайте на сигнал клювання.';
    }

    function sanitizeModuleState(raw) {
        const def = getDefaultModuleState();
        const s = Object.assign({}, def, raw || {});

        if (typeof s.larp !== 'number' || isNaN(s.larp) || s.larp < 0) s.larp = 0;
        if (typeof s.totalLarp !== 'number' || isNaN(s.totalLarp) || s.totalLarp < s.larp) {
            s.totalLarp = s.larp;
        }
        if (typeof s.currentStep !== 'number' || s.currentStep < 1 || s.currentStep > MAX_STEP) s.currentStep = 1;
        if (typeof s.maxUnlockedStep !== 'number' || s.maxUnlockedStep < 1 || s.maxUnlockedStep > MAX_STEP) s.maxUnlockedStep = 1;
        if (typeof s.highestStep !== 'number' || s.highestStep < 1 || s.highestStep > MAX_STEP) s.highestStep = 1;
        s.highestStep = Math.max(s.highestStep, s.currentStep, s.maxUnlockedStep);

        if (typeof s.targetStep !== 'number' || s.targetStep < 1 || s.targetStep > MAX_STEP) {
            s.targetStep = s.currentStep;
        }
        if (typeof s.moveProgressSec !== 'number' || isNaN(s.moveProgressSec) || s.moveProgressSec < 0) {
            s.moveProgressSec = 0;
        }
        if (typeof s.roomMultLvl !== 'number' || isNaN(s.roomMultLvl) || s.roomMultLvl < 0) {
            s.roomMultLvl = 0;
        }

        // Сніжинки (20 сходинка)
        if (typeof s.snow !== 'number' || isNaN(s.snow) || s.snow < 0) s.snow = 0;
        if (typeof s.totalSnow !== 'number' || isNaN(s.totalSnow) || s.totalSnow < s.snow) {
            s.totalSnow = s.snow;
        }
        if (typeof s.snowMultLvl !== 'number' || isNaN(s.snowMultLvl) || s.snowMultLvl < 0) s.snowMultLvl = 0;
        if (typeof s.snowSpeedLvl !== 'number' || isNaN(s.snowSpeedLvl) || s.snowSpeedLvl < 0) s.snowSpeedLvl = 0;
        if (s.snowSpeedLvl > SNOW_SPEED_MAX_LVL) s.snowSpeedLvl = SNOW_SPEED_MAX_LVL;
        if (typeof s.snowLarpMultLvl !== 'number' || isNaN(s.snowLarpMultLvl) || s.snowLarpMultLvl < 0) s.snowLarpMultLvl = 0;

        // Сміття (30 сходинка)
        if (typeof s.trash !== 'number' || isNaN(s.trash) || s.trash < 0) s.trash = 0;
        if (typeof s.totalTrash !== 'number' || isNaN(s.totalTrash) || s.totalTrash < s.trash) {
            s.totalTrash = s.trash;
        }
        if (typeof s.trashMultLvl !== 'number' || isNaN(s.trashMultLvl) || s.trashMultLvl < 0) s.trashMultLvl = 0;
        if (typeof s.trashSpeedLvl !== 'number' || isNaN(s.trashSpeedLvl) || s.trashSpeedLvl < 0) s.trashSpeedLvl = 0;
        if (s.trashSpeedLvl > TRASH_SPEED_MAX_LVL) s.trashSpeedLvl = TRASH_SPEED_MAX_LVL;
        if (typeof s.trashLarpMultLvl !== 'number' || isNaN(s.trashLarpMultLvl) || s.trashLarpMultLvl < 0) s.trashLarpMultLvl = 0;

        // Кімната 40 (Швидкість та Офлайн, макс 100 рівень)
        if (typeof s.stepSpeedLvl !== 'number' || isNaN(s.stepSpeedLvl) || s.stepSpeedLvl < 0) s.stepSpeedLvl = 0;
        if (typeof s.offlineLarpLvl !== 'number' || isNaN(s.offlineLarpLvl) || s.offlineLarpLvl < 0) s.offlineLarpLvl = 0;
        if (s.offlineLarpLvl > OFFLINE_UPG_MAX_LVL) s.offlineLarpLvl = OFFLINE_UPG_MAX_LVL;

        // Кімната 50 (Курочка, Когут, Золотий Когут та Пір'я)
        if (typeof s.feathers !== 'number' || isNaN(s.feathers) || s.feathers < 0) s.feathers = 0;
        if (typeof s.totalFeathers !== 'number' || isNaN(s.totalFeathers) || s.totalFeathers < s.feathers) {
            s.totalFeathers = s.feathers;
        }
        if (typeof s.featherMultLvl !== 'number' || isNaN(s.featherMultLvl) || s.featherMultLvl < 0) s.featherMultLvl = 0;
        if (typeof s.featherLarpMultLvl !== 'number' || isNaN(s.featherLarpMultLvl) || s.featherLarpMultLvl < 0) s.featherLarpMultLvl = 0;
        if (!['chicken', 'rooster', 'golden_rooster'].includes(s.room50MobType)) {
            s.room50MobType = 'chicken';
        }
        if (typeof s.roostersKilled !== 'number' || isNaN(s.roostersKilled) || s.roostersKilled < 0) {
            s.roostersKilled = 0;
        }
        const mobCfg = getRoom50MobConfig(s.room50MobType);
        if (typeof s.chickenHp !== 'number' || isNaN(s.chickenHp) || s.chickenHp < 0 || s.chickenHp > mobCfg.maxHp) {
            s.chickenHp = mobCfg.maxHp;
        }
        if (typeof s.chickenRespawnEndMs !== 'number' || isNaN(s.chickenRespawnEndMs) || s.chickenRespawnEndMs <= 0) {
            s.chickenRespawnEndMs = null;
        }
        if (s.chickenHp <= 0 && !s.chickenRespawnEndMs) {
            s.chickenHp = mobCfg.maxHp;
        }

        // Кімната 60 (Шанси золотих і смарагдових предметів)
        if (typeof s.goldSnowLvl !== 'number' || isNaN(s.goldSnowLvl) || s.goldSnowLvl < 0) s.goldSnowLvl = 0;
        if (s.goldSnowLvl > GOLD_SNOW_MAX_LVL) s.goldSnowLvl = GOLD_SNOW_MAX_LVL;
        if (typeof s.emeraldSnowLvl !== 'number' || isNaN(s.emeraldSnowLvl) || s.emeraldSnowLvl < 0) s.emeraldSnowLvl = 0;
        if (s.emeraldSnowLvl > EMERALD_SNOW_MAX_LVL) s.emeraldSnowLvl = EMERALD_SNOW_MAX_LVL;

        if (typeof s.goldTrashLvl !== 'number' || isNaN(s.goldTrashLvl) || s.goldTrashLvl < 0) s.goldTrashLvl = 0;
        if (s.goldTrashLvl > GOLD_TRASH_MAX_LVL) s.goldTrashLvl = GOLD_TRASH_MAX_LVL;
        if (typeof s.emeraldTrashLvl !== 'number' || isNaN(s.emeraldTrashLvl) || s.emeraldTrashLvl < 0) s.emeraldTrashLvl = 0;
        if (s.emeraldTrashLvl > EMERALD_TRASH_MAX_LVL) s.emeraldTrashLvl = EMERALD_TRASH_MAX_LVL;

        // Кімната 70 (Вітаміни та Овочі)
        if (typeof s.vitamins !== 'number' || isNaN(s.vitamins) || s.vitamins < 0) s.vitamins = 0;
        if (typeof s.totalVitamins !== 'number' || isNaN(s.totalVitamins) || s.totalVitamins < s.vitamins) {
            s.totalVitamins = s.vitamins;
        }
        if (typeof s.vitaminMultLvl !== 'number' || isNaN(s.vitaminMultLvl) || s.vitaminMultLvl < 0) s.vitaminMultLvl = 0;
        if (typeof s.mergeLv2ChanceLvl !== 'number' || isNaN(s.mergeLv2ChanceLvl) || s.mergeLv2ChanceLvl < 0) s.mergeLv2ChanceLvl = 0;
        if (s.mergeLv2ChanceLvl > MERGE_LV2_MAX_LVL) s.mergeLv2ChanceLvl = MERGE_LV2_MAX_LVL;
        if (typeof s.mergeLarpMultLvl !== 'number' || isNaN(s.mergeLarpMultLvl) || s.mergeLarpMultLvl < 0) s.mergeLarpMultLvl = 0;

        if (!Array.isArray(s.savedMergeItems)) {
            s.savedMergeItems = [];
        } else {
            s.savedMergeItems = s.savedMergeItems
                .filter(it => it && typeof it.xPct === 'number' && typeof it.yPct === 'number' && typeof it.level === 'number' && it.level >= 1 && it.level <= 999)
                .slice(0, MAX_MERGE_ITEMS);
        }

        // Кімната 80 (Сніжна буря) + Кімната 90 (Прокачки мобів)
        if (typeof s.stormDurationLvl !== 'number' || isNaN(s.stormDurationLvl) || s.stormDurationLvl < 0) s.stormDurationLvl = 0;
        if (typeof s.stormCooldownLvl !== 'number' || isNaN(s.stormCooldownLvl) || s.stormCooldownLvl < 0) s.stormCooldownLvl = 0;
        if (s.stormCooldownLvl > STORM_COOLDOWN_MAX_LVL) s.stormCooldownLvl = STORM_COOLDOWN_MAX_LVL;
        if (typeof s.stormSpeedLvl !== 'number' || isNaN(s.stormSpeedLvl) || s.stormSpeedLvl < 0) s.stormSpeedLvl = 0;
        if (s.stormSpeedLvl > STORM_SPAWN_MAX_LVL) s.stormSpeedLvl = STORM_SPAWN_MAX_LVL;

        if (typeof s.stormActiveEndMs !== 'number' || isNaN(s.stormActiveEndMs) || s.stormActiveEndMs <= 0) {
            s.stormActiveEndMs = null;
        }
        if (typeof s.stormCooldownEndMs !== 'number' || isNaN(s.stormCooldownEndMs) || s.stormCooldownEndMs <= 0) {
            s.stormCooldownEndMs = null;
        }

        if (typeof s.mobDamageLvl !== 'number' || isNaN(s.mobDamageLvl) || s.mobDamageLvl < 0) s.mobDamageLvl = 0;
        if (s.mobDamageLvl > MOB_DMG_MAX_LVL) s.mobDamageLvl = MOB_DMG_MAX_LVL;
        if (typeof s.mobRespawnLvl !== 'number' || isNaN(s.mobRespawnLvl) || s.mobRespawnLvl < 0) s.mobRespawnLvl = 0;
        if (s.mobRespawnLvl > MOB_SPAWN_MAX_LVL) s.mobRespawnLvl = MOB_SPAWN_MAX_LVL;

        // Кімната 110 (Прибиральник)
        if (typeof s.cleanerDurationLvl !== 'number' || isNaN(s.cleanerDurationLvl) || s.cleanerDurationLvl < 0) {
            s.cleanerDurationLvl = 0;
        }
        if (typeof s.cleanerActiveEndMs !== 'number' || isNaN(s.cleanerActiveEndMs) || s.cleanerActiveEndMs <= 0) {
            s.cleanerActiveEndMs = null;
        }
        if (typeof s.cleanerCooldownEndMs !== 'number' || isNaN(s.cleanerCooldownEndMs) || s.cleanerCooldownEndMs <= 0) {
            s.cleanerCooldownEndMs = null;
        }

        // Кімната 120 (Буріння вниз — Камінь)
        if (typeof s.stone !== 'number' || isNaN(s.stone) || s.stone < 0) s.stone = 0;
        if (typeof s.totalStone !== 'number' || isNaN(s.totalStone) || s.totalStone < s.stone) {
            s.totalStone = s.stone;
        }
        if (typeof s.drillDepthMeters !== 'number' || isNaN(s.drillDepthMeters) || s.drillDepthMeters < 0) {
            s.drillDepthMeters = 0;
        }
        if (typeof s.stoneMultLvl !== 'number' || isNaN(s.stoneMultLvl) || s.stoneMultLvl < 0) s.stoneMultLvl = 0;
        if (typeof s.stoneLarpMultLvl !== 'number' || isNaN(s.stoneLarpMultLvl) || s.stoneLarpMultLvl < 0) s.stoneLarpMultLvl = 0;

        if (typeof s.drill1CdLvl !== 'number' || isNaN(s.drill1CdLvl) || s.drill1CdLvl < 0) s.drill1CdLvl = 0;
        if (s.drill1CdLvl > DRILL1_CD_MAX_LVL) s.drill1CdLvl = DRILL1_CD_MAX_LVL;
        if (typeof s.drill1ReadyAtMs !== 'number' || isNaN(s.drill1ReadyAtMs) || s.drill1ReadyAtMs <= 0) {
            s.drill1ReadyAtMs = null;
        }

        s.drill2Unlocked = Boolean(s.drill2Unlocked);
        if (typeof s.drill2CdLvl !== 'number' || isNaN(s.drill2CdLvl) || s.drill2CdLvl < 0) s.drill2CdLvl = 0;
        if (s.drill2CdLvl > DRILL2_CD_MAX_LVL) s.drill2CdLvl = DRILL2_CD_MAX_LVL;
        if (typeof s.drill2ReadyAtMs !== 'number' || isNaN(s.drill2ReadyAtMs) || s.drill2ReadyAtMs <= 0) {
            s.drill2ReadyAtMs = null;
        }

        s.drill3Unlocked = Boolean(s.drill3Unlocked);
        if (typeof s.drill3CdLvl !== 'number' || isNaN(s.drill3CdLvl) || s.drill3CdLvl < 0) s.drill3CdLvl = 0;
        s.drill3CdLvl = Math.min(DRILL34_CD_MAX_LVL, Math.floor(s.drill3CdLvl));
        if (typeof s.drill3ReadyAtMs !== 'number' || isNaN(s.drill3ReadyAtMs) || s.drill3ReadyAtMs <= 0) {
            s.drill3ReadyAtMs = null;
        }
        s.drill4Unlocked = Boolean(s.drill4Unlocked);
        if (typeof s.drill4CdLvl !== 'number' || isNaN(s.drill4CdLvl) || s.drill4CdLvl < 0) s.drill4CdLvl = 0;
        s.drill4CdLvl = Math.min(DRILL34_CD_MAX_LVL, Math.floor(s.drill4CdLvl));
        if (typeof s.drill4ReadyAtMs !== 'number' || isNaN(s.drill4ReadyAtMs) || s.drill4ReadyAtMs <= 0) {
            s.drill4ReadyAtMs = null;
        }

        // Кімната 130 (Телепортер)
        if (typeof s.teleportDurationLvl !== 'number' || isNaN(s.teleportDurationLvl) || s.teleportDurationLvl < 0) {
            s.teleportDurationLvl = 0;
        }
        if (typeof s.teleportCooldownLvl !== 'number' || isNaN(s.teleportCooldownLvl) || s.teleportCooldownLvl < 0) {
            s.teleportCooldownLvl = 0;
        }
        if (s.teleportCooldownLvl > TELEPORT_COOLDOWN_MAX_LVL) s.teleportCooldownLvl = TELEPORT_COOLDOWN_MAX_LVL;
        if (typeof s.teleportTravelLvl !== 'number' || isNaN(s.teleportTravelLvl) || s.teleportTravelLvl < 0) {
            s.teleportTravelLvl = 0;
        }
        if (s.teleportTravelLvl > TELEPORT_TRAVEL_MAX_LVL) s.teleportTravelLvl = TELEPORT_TRAVEL_MAX_LVL;

        if (typeof s.teleportActiveEndMs !== 'number' || isNaN(s.teleportActiveEndMs) || s.teleportActiveEndMs <= 0) {
            s.teleportActiveEndMs = null;
        }
        if (typeof s.teleportCooldownEndMs !== 'number' || isNaN(s.teleportCooldownEndMs) || s.teleportCooldownEndMs <= 0) {
            s.teleportCooldownEndMs = null;
        }
        if (typeof s.teleportingToStep !== 'number' || isNaN(s.teleportingToStep) || !ROOM_STEPS.includes(s.teleportingToStep)) {
            s.teleportingToStep = null;
        }
        if (typeof s.teleportArrivalEndMs !== 'number' || isNaN(s.teleportArrivalEndMs) || s.teleportArrivalEndMs <= 0) {
            s.teleportArrivalEndMs = null;
            s.teleportingToStep = null;
        }

        // Кімната 140 (Вогняні сніжинки)
        if (typeof s.fireSnow !== 'number' || isNaN(s.fireSnow) || s.fireSnow < 0) s.fireSnow = 0;
        if (typeof s.totalFireSnow !== 'number' || isNaN(s.totalFireSnow) || s.totalFireSnow < s.fireSnow) {
            s.totalFireSnow = s.fireSnow;
        }
        if (typeof s.fireSnowMultLvl !== 'number' || isNaN(s.fireSnowMultLvl) || s.fireSnowMultLvl < 0) {
            s.fireSnowMultLvl = 0;
        }
        if (typeof s.fireSnowSnowBoostLvl !== 'number' || isNaN(s.fireSnowSnowBoostLvl) || s.fireSnowSnowBoostLvl < 0) {
            s.fireSnowSnowBoostLvl = 0;
        }
        if (typeof s.fireSnowLarpLvl !== 'number' || isNaN(s.fireSnowLarpLvl) || s.fireSnowLarpLvl < 0) {
            s.fireSnowLarpLvl = 0;
        }

        // Кімната 150 (Бос Орангутанг)
        if (typeof s.orangutanHeads !== 'number' || isNaN(s.orangutanHeads) || s.orangutanHeads < 0) {
            s.orangutanHeads = 0;
        }
        if (typeof s.totalOrangutanHeads !== 'number' || isNaN(s.totalOrangutanHeads) || s.totalOrangutanHeads < s.orangutanHeads) {
            s.totalOrangutanHeads = s.orangutanHeads;
        }
        if (typeof s.orangutanHp !== 'number' || isNaN(s.orangutanHp) || s.orangutanHp < 0 || s.orangutanHp > ORANGUTAN_MAX_HP) {
            s.orangutanHp = ORANGUTAN_MAX_HP;
        }
        if (typeof s.orangutanRespawnEndMs !== 'number' || isNaN(s.orangutanRespawnEndMs) || s.orangutanRespawnEndMs <= 0) {
            s.orangutanRespawnEndMs = null;
        }
        if (s.orangutanHp <= 0 && !s.orangutanRespawnEndMs) {
            s.orangutanHp = ORANGUTAN_MAX_HP;
        }
        if (typeof s.orangutanBombCooldownEndMs !== 'number' || isNaN(s.orangutanBombCooldownEndMs) || s.orangutanBombCooldownEndMs <= 0) {
            s.orangutanBombCooldownEndMs = null;
        }
        if (typeof s.orangutanHeadMultLvl !== 'number' || isNaN(s.orangutanHeadMultLvl) || s.orangutanHeadMultLvl < 0) {
            s.orangutanHeadMultLvl = 0;
        }
        if (typeof s.orangutanBombCostLvl !== 'number' || isNaN(s.orangutanBombCostLvl) || s.orangutanBombCostLvl < 0) {
            s.orangutanBombCostLvl = 0;
        }
        if (s.orangutanBombCostLvl > ORANGUTAN_BOMB_MAX_LVL) {
            s.orangutanBombCostLvl = ORANGUTAN_BOMB_MAX_LVL;
        }
        if (typeof s.orangutanLarpLvl !== 'number' || isNaN(s.orangutanLarpLvl) || s.orangutanLarpLvl < 0) {
            s.orangutanLarpLvl = 0;
        }

        // Кімната 160 (Когут та Золотий Когут)
        if (typeof s.roosterChanceLvl !== 'number' || isNaN(s.roosterChanceLvl) || s.roosterChanceLvl < 0) {
            s.roosterChanceLvl = 0;
        }
        if (s.roosterChanceLvl > ROOSTER_CHANCE_MAX_LVL) {
            s.roosterChanceLvl = ROOSTER_CHANCE_MAX_LVL;
        }
        if (typeof s.goldenRoosterChanceLvl !== 'number' || isNaN(s.goldenRoosterChanceLvl) || s.goldenRoosterChanceLvl < 0) {
            s.goldenRoosterChanceLvl = 0;
        }
        if (s.goldenRoosterChanceLvl > GOLDEN_ROOSTER_CHANCE_MAX_LVL) {
            s.goldenRoosterChanceLvl = GOLDEN_ROOSTER_CHANCE_MAX_LVL;
        }

        sanitizeAdvancedRoomState(s);

        if (typeof s.lastGlobalTime !== 'number' || isNaN(s.lastGlobalTime) || s.lastGlobalTime <= 0) {
            s.lastGlobalTime = null;
        }
        if (!['stairs', 'room', 'multipliers', 'leaderboard'].includes(s.savedSubTab)) {
            s.savedSubTab = 'stairs';
        }
        if (!ROOM_STEPS.includes(s.savedRoomStep)) {
            s.savedRoomStep = ROOM_STEPS.includes(s.currentStep) ? s.currentStep : 10;
        }
        return s;
    }

    function getProgressScore(s) {
        return (s.totalLarp || 0)
            + (s.larp || 0)
            + (s.maxUnlockedStep || 1) * 1000
            + (s.roomMultLvl || 0) * 1000
            + (s.totalSnow || 0) * 10
            + (s.totalTrash || 0) * 10
            + (s.stepSpeedLvl || 0) * 500
            + (s.offlineLarpLvl || 0) * 500
            + (s.totalFeathers || 0) * 50
            + (s.goldSnowLvl || 0) * 5000
            + (s.emeraldSnowLvl || 0) * 10000
            + (s.goldTrashLvl || 0) * 5000
            + (s.emeraldTrashLvl || 0) * 10000
            + (s.totalVitamins || 0) * 100
            + (s.mobDamageLvl || 0) * 10000
            + (s.mobRespawnLvl || 0) * 10000
            + (s.stormDurationLvl || 0) * 10000
            + (s.cleanerDurationLvl || 0) * 15000
            + (s.totalStone || 0) * 200
            + (s.stoneMultLvl || 0) * 20000
            + (s.stoneLarpMultLvl || 0) * 20000
            + (s.teleportDurationLvl || 0) * 30000
            + (s.totalFireSnow || 0) * 50000
            + (s.fireSnowMultLvl || 0) * 50000
            + (s.fireSnowSnowBoostLvl || 0) * 50000
            + (s.fireSnowLarpLvl || 0) * 50000
            + (s.totalOrangutanHeads || 0) * 250000
            + (s.orangutanHeadMultLvl || 0) * 250000
            + (s.orangutanBombCostLvl || 0) * 250000
            + (s.orangutanLarpLvl || 0) * 250000
            + (s.roosterChanceLvl || 0) * 1000000
            + (s.goldenRoosterChanceLvl || 0) * 2000000
            + (s.roostersKilled || 0) * 100000
            + (s.titleOpenedTotal || 0) * 1000
            + (s.recycledMaterial || 0) * 100
            + (s.totalMagic || 0) * 100
            + (s.potionsBrewedTotal || 0) * 10000
            + (s.totalFish || 0) * 50;
    }

    function attachStateToRoot(s) {
        const root = getRootState();
        root.auraLarpMonster = s;
        try {
            if (typeof state !== 'undefined' && state && typeof state === 'object') {
                state.auraLarpMonster = s;
            }
        } catch (e) {}
        if (typeof window.state === 'object' && window.state) {
            window.state.auraLarpMonster = s;
        }
    }

    function restoreSavedMergeItems(s) {
        if (activeMergeItems.length === 0 && Array.isArray(s.savedMergeItems) && s.savedMergeItems.length > 0) {
            activeMergeItems = s.savedMergeItems.map(it => ({
                id: nextMergeId++,
                xPct: it.xPct,
                yPct: it.yPct,
                level: it.level
            }));
        }
    }

    function initAuraLarpMonsterState() {
        const root = getRootState();

        if (moduleState) {
            if (root.auraLarpMonster && root.auraLarpMonster !== moduleState) {
                const external = sanitizeModuleState(root.auraLarpMonster);
                if (getProgressScore(external) > getProgressScore(moduleState)) {
                    Object.assign(moduleState, external);
                }
            }
            attachStateToRoot(moduleState);
            return moduleState;
        }

        let localBackup = null;
        try {
            const rawLocal = localStorage.getItem(STORAGE_KEY);
            if (rawLocal) {
                localBackup = JSON.parse(rawLocal);
            }
        } catch (e) {}

        const fromRoot = root.auraLarpMonster ? sanitizeModuleState(root.auraLarpMonster) : null;
        const fromLocal = localBackup ? sanitizeModuleState(localBackup) : null;

        if (fromRoot && fromLocal) {
            moduleState = getProgressScore(fromLocal) >= getProgressScore(fromRoot) ? fromLocal : fromRoot;
            if (!moduleState.lastGlobalTime) {
                moduleState.lastGlobalTime = fromLocal.lastGlobalTime || fromRoot.lastGlobalTime || null;
            }
        } else if (fromLocal) {
            moduleState = fromLocal;
        } else if (fromRoot) {
            moduleState = fromRoot;
        } else {
            moduleState = getDefaultModuleState();
        }

        restoreSavedMergeItems(moduleState);
        attachStateToRoot(moduleState);
        return moduleState;
    }

    function persistAuraLarpState(callMainSave) {
        const s = initAuraLarpMonsterState();
        s.wasActive = isAuraLarpModeActive;
        s.savedSubTab = activeLarpSubTab;
        s.savedRoomStep = activeRoomStep;
        s.savedMergeItems = activeMergeItems.map(it => ({
            xPct: it.xPct,
            yPct: it.yPct,
            level: it.level
        }));
        s.savedMergeItems230 = activeMergeItems230.map(it => ({ xPct: it.xPct, yPct: it.yPct, level: it.level }));

        if (isGlobalTimeVerified) {
            s.lastGlobalTime = Date.now() + globalTimeOffsetMs;
        }

        attachStateToRoot(s);

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        } catch (e) {}

        if (callMainSave && isMainGameReady() && typeof window.saveGame === 'function') {
            window.saveGame();
        }
    }

    // ------------------------------------------
    // ГЛОБАЛЬНИЙ ЧАС ТА ОФЛАЙН-ПРОГРЕС
    // ------------------------------------------
    function fetchWithTimeout(url, timeoutMs) {
        return new Promise((resolve, reject) => {
            const controller = new AbortController();
            const timer = setTimeout(() => {
                controller.abort();
                reject(new Error('Timeout'));
            }, timeoutMs);

            fetch(url, { signal: controller.signal, cache: 'no-store' })
                .then(res => {
                    clearTimeout(timer);
                    resolve(res);
                })
                .catch(err => {
                    clearTimeout(timer);
                    reject(err);
                });
        });
    }

    async function fetchBinanceTime() {
        const res = await fetchWithTimeout('https://api.binance.com/api/v3/time', 3500);
        if (!res.ok) throw new Error('Bad status');
        const data = await res.json();
        if (data && typeof data.serverTime === 'number' && data.serverTime > 1700000000000) {
            return data.serverTime;
        }
        throw new Error('Invalid time');
    }

    async function fetchCoinbaseTime() {
        const res = await fetchWithTimeout('https://api.coinbase.com/v2/time', 3500);
        if (!res.ok) throw new Error('Bad status');
        const data = await res.json();
        if (data && data.data && typeof data.data.epoch === 'number') {
            const ms = data.data.epoch * 1000;
            if (ms > 1700000000000) return ms;
        }
        throw new Error('Invalid time');
    }

    async function fetchTimeApiIo() {
        const res = await fetchWithTimeout('https://timeapi.io/api/time/current/zone?timeZone=UTC', 4000);
        if (!res.ok) throw new Error('Bad status');
        const data = await res.json();
        if (data && data.dateTime) {
            const isoStr = data.dateTime.endsWith('Z') ? data.dateTime : data.dateTime + 'Z';
            const ms = new Date(isoStr).getTime();
            if (!isNaN(ms) && ms > 1700000000000) return ms;
        }
        throw new Error('Invalid time');
    }

    async function fetchWorldTimeApi() {
        const res = await fetchWithTimeout('https://worldtimeapi.org/api/timezone/Etc/UTC', 4000);
        if (!res.ok) throw new Error('Bad status');
        const data = await res.json();
        if (data && typeof data.unixtime === 'number') {
            const ms = data.unixtime * 1000;
            if (!isNaN(ms) && ms > 1700000000000) return ms;
        }
        throw new Error('Invalid time');
    }

    async function fetchFirebaseServerTime() {
        if (typeof firebase === 'undefined' || !firebase.database) {
            throw new Error('No firebase');
        }
        return await new Promise((resolve, reject) => {
            const connRef = firebase.database().ref('.info/connected');
            let done = false;

            const timer = setTimeout(() => {
                if (!done) {
                    done = true;
                    connRef.off('value', onConn);
                    reject(new Error('Firebase connect timeout'));
                }
            }, 4000);

            function onConn(snap) {
                if (snap && snap.val() === true && !done) {
                    done = true;
                    clearTimeout(timer);
                    connRef.off('value', onConn);

                    firebase.database().ref('.info/serverTimeOffset').once('value', offsetSnap => {
                        const offset = (offsetSnap && offsetSnap.val()) || 0;
                        const ms = Date.now() + offset;
                        if (!isNaN(ms) && ms > 1700000000000) {
                            resolve(ms);
                        } else {
                            reject(new Error('Invalid firebase time'));
                        }
                    }, err => reject(err));
                }
            }

            connRef.on('value', onConn);
        });
    }

    async function fetchGlobalTimeMs() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            return null;
        }

        const sources = [
            fetchBinanceTime(),
            fetchCoinbaseTime(),
            fetchTimeApiIo(),
            fetchWorldTimeApi(),
            fetchFirebaseServerTime()
        ];

        try {
            if (typeof Promise.any === 'function') {
                return await Promise.any(sources);
            }
            return await new Promise((resolve, reject) => {
                let rejectedCount = 0;
                sources.forEach(p => {
                    p.then(resolve).catch(() => {
                        rejectedCount++;
                        if (rejectedCount === sources.length) {
                            reject(new Error('All sources failed'));
                        }
                    });
                });
            });
        } catch (e) {
            return null;
        }
    }

    async function verifyGlobalTimeAndApplyOfflineProgress() {
        if (isCheckingGlobalTime) return;
        isCheckingGlobalTime = true;

        const s = initAuraLarpMonsterState();
        const offlinePct = getOfflineLarpPercent();

        if (isAuraLarpModeActive && offlinePct > 0) {
            renderAuraLarpMonsterUI(false);
        }

        const globalNowMs = await fetchGlobalTimeMs();
        isCheckingGlobalTime = false;

        if (globalNowMs === null) {
            isGlobalTimeVerified = false;
            noInternetError = true;
            if (isAuraLarpModeActive && offlinePct > 0) {
                renderAuraLarpMonsterUI(false);
            }
            return;
        }

        globalTimeOffsetMs = globalNowMs - Date.now();
        isGlobalTimeVerified = true;
        noInternetError = false;

        if (s.lastGlobalTime && globalNowMs > s.lastGlobalTime) {
            const elapsedSec = (globalNowMs - s.lastGlobalTime) / 1000;

            if (elapsedSec > 0) {
                // Концентрація магії та риби відновлюється і під час офлайну:
                // +1% за кожні 20 секунд, максимум 100%. Тимчасові зілля
                // офлайн не діють і не витрачають свій час дії.
                const magicConcentrationBefore = Number(s.magicConcentration) || 0;
                const fishConcentrationBefore = Number(s.fishConcentration) || 0;
                s.magicConcentration = Math.min(100, magicConcentrationBefore + elapsedSec / 20);
                s.fishConcentration = Math.min(100, fishConcentrationBefore + elapsedSec / 20);
            }

            // Інший офлайн-прогрес (пересування та ларпи) залишається
            // підпорядкованим чинному відсотку офлайн-заробітку.
            if (elapsedSec >= 2 && offlinePct > 0) {
                let remainingMoveSec = elapsedSec;
                const moveSpeed = getCharacterMoveSpeed(false);
                while (s.currentStep !== s.targetStep && remainingMoveSec > 0) {
                    const secToNext = Math.max(0, (1.0 - s.moveProgressSec) / moveSpeed);
                    if (remainingMoveSec >= secToNext) {
                        remainingMoveSec -= secToNext;
                        s.moveProgressSec = 0;
                        s.currentStep += (s.targetStep > s.currentStep ? 1 : -1);
                        s.highestStep = Math.max(s.highestStep || 1, s.currentStep);
                    } else {
                        s.moveProgressSec += remainingMoveSec * moveSpeed;
                        remainingMoveSec = 0;
                    }
                }

                const highestStepRate = getHighestStepLarpPerSecond(false);
                const baseOfflineEarned = highestStepRate * elapsedSec;
                const earnedOffline = baseOfflineEarned * (offlinePct / 100);

                if (earnedOffline > 0) {
                    s.larp += earnedOffline;
                    s.totalLarp += earnedOffline;
                    if (Math.floor(earnedOffline) >= 1) {
                        offlineRewardReport = {
                            elapsedSec: elapsedSec,
                            earnedOffline: earnedOffline,
                            offlinePct: offlinePct,
                            highestStep: getHighestUnlockedStepNumber()
                        };
                    }
                }
            }
        }

        s.lastGlobalTime = globalNowMs;
        persistAuraLarpState(isMainGameReady());
        syncLarpLeaderboard(true);

        if (isAuraLarpModeActive) {
            renderAuraLarpMonsterUI(false);
        }
    }

    function dismissOfflineReport() {
        offlineRewardReport = null;
        if (isAuraLarpModeActive) {
            renderAuraLarpMonsterUI(false);
        }
    }

    // ------------------------------------------
    // РОЗРАХУНОК МНОЖНИКІВ, ЦІН ТА ПОЗИЦІЇ
    // ------------------------------------------
    function getVisualStepPosition() {
        const s = initAuraLarpMonsterState();
        if (s.currentStep === s.targetStep) return s.currentStep;
        const dir = s.targetStep > s.currentStep ? 1 : -1;
        const raw = s.currentStep + dir * Math.min(1, Math.max(0, s.moveProgressSec));
        return Math.min(MAX_STEP, Math.max(1, raw));
    }

    function getStepLeftCss(stepValue) {
        const clamped = Math.min(MAX_STEP, Math.max(1, stepValue));
        return `calc(${STEP_BASE_PX}px + ${((clamped - 1) * STEP_INDENT_PCT_PER_LEVEL).toFixed(3)}%)`;
    }

    function getStepCenterCss(stepValue) {
        const clamped = Math.min(MAX_STEP, Math.max(1, stepValue));
        return `calc(${STEP_BASE_PX + STEP_BAR_PX * 0.5}px + ${((clamped - 1) * STEP_INDENT_PCT_PER_LEVEL).toFixed(3)}%)`;
    }

    function getStairMultiplier() {
        const s = initAuraLarpMonsterState();
        const step = (s.potionEffects && s.potionEffects.highestStep > 0) ? getHighestUnlockedStepNumber() : s.currentStep;
        const found = STAIRS_CONFIG.find(item => item.step === step);
        return found ? found.mult : 1.0;
    }

    function getHighestUnlockedStepNumber() {
        const s = initAuraLarpMonsterState();
        return Math.min(MAX_STEP, Math.max(1, s.maxUnlockedStep || 1, s.highestStep || 1));
    }

    function getHighestStairMultiplier() {
        const topStep = getHighestUnlockedStepNumber();
        const found = STAIRS_CONFIG.find(item => item.step === topStep);
        return found ? found.mult : 1.0;
    }

    // Кімната 10 сходинки
    function getRoomLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.roomMultLvl;
        if (lvl <= 0) return 1.0;
        return Number((ROOM_FIRST_MULT + (lvl - 1) * ROOM_MULT_STEP).toFixed(2));
    }

    function getNextRoomLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.roomMultLvl;
        return Number((ROOM_FIRST_MULT + lvl * ROOM_MULT_STEP).toFixed(2));
    }

    function getRoomUpgradeCost() {
        const s = initAuraLarpMonsterState();
        const lvl = s.roomMultLvl;
        return Math.round(ROOM_BASE_COST * Math.pow(ROOM_COST_SCALE, lvl));
    }

    // Кімната 20 сходинки (Сніжинки) + буст зі 140 кімнати
    function getBaseSnowMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.snowMultLvl || 0);
    }

    function getSnowMultiplier() {
        const s = initAuraLarpMonsterState();
        const potionMult = s.potionEffects && s.potionEffects.snow > 0 ? 1.5 : 1;
        return Number((getBaseSnowMultiplier() * getFireSnowSnowBoostMultiplier() * potionMult).toFixed(2));
    }

    function getNextSnowMultiplier() {
        return Number(((getBaseSnowMultiplier() + 1) * getFireSnowSnowBoostMultiplier()).toFixed(2));
    }

    function getSnowMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(SNOW_MULT_BASE_COST * Math.pow(SNOW_MULT_COST_SCALE, s.snowMultLvl || 0));
    }

    function getSnowSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(SNOW_SPEED_MAX_LVL, s.snowSpeedLvl || 0);
        return Number(Math.max(0.2, SNOW_BASE_SPAWN_SEC - lvl * SNOW_SPEED_STEP_SEC).toFixed(2));
    }

    function getNextSnowSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(SNOW_SPEED_MAX_LVL, (s.snowSpeedLvl || 0) + 1);
        return Number(Math.max(0.2, SNOW_BASE_SPAWN_SEC - nextLvl * SNOW_SPEED_STEP_SEC).toFixed(2));
    }

    function getSnowSpeedUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(SNOW_SPEED_BASE_COST * Math.pow(SNOW_SPEED_COST_SCALE, s.snowSpeedLvl || 0));
    }

    function getSnowLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.snowLarpMultLvl || 0;
        if (lvl <= 0) return 1.0;
        return Number((SNOW_LARP_FIRST_MULT + (lvl - 1) * SNOW_LARP_MULT_STEP).toFixed(2));
    }

    function getNextSnowLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.snowLarpMultLvl || 0;
        return Number((SNOW_LARP_FIRST_MULT + lvl * SNOW_LARP_MULT_STEP).toFixed(2));
    }

    function getSnowLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(SNOW_LARP_BASE_COST * Math.pow(SNOW_LARP_COST_SCALE, s.snowLarpMultLvl || 0));
    }

    // Кімната 30 сходинки (Прибирання сміття)
    function getTrashMultiplier() {
        const s = initAuraLarpMonsterState();
        const potionMult = s.potionEffects && s.potionEffects.trash > 0 ? 1.5 : 1;
        return (1 + (s.trashMultLvl || 0)) * potionMult;
    }

    function getNextTrashMultiplier() {
        return getTrashMultiplier() + 1;
    }

    function getTrashMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TRASH_MULT_BASE_COST * Math.pow(TRASH_MULT_COST_SCALE, s.trashMultLvl || 0));
    }

    function getTrashSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(TRASH_SPEED_MAX_LVL, s.trashSpeedLvl || 0);
        return Number(Math.max(0.4, TRASH_BASE_SPAWN_SEC - lvl * TRASH_SPEED_STEP_SEC).toFixed(2));
    }

    function getNextTrashSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(TRASH_SPEED_MAX_LVL, (s.trashSpeedLvl || 0) + 1);
        return Number(Math.max(0.4, TRASH_BASE_SPAWN_SEC - nextLvl * TRASH_SPEED_STEP_SEC).toFixed(2));
    }

    function getTrashSpeedUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TRASH_SPEED_BASE_COST * Math.pow(TRASH_SPEED_COST_SCALE, s.trashSpeedLvl || 0));
    }

    function getTrashLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.trashLarpMultLvl || 0;
        if (lvl <= 0) return 1.0;
        return Number((TRASH_LARP_FIRST_MULT + (lvl - 1) * TRASH_LARP_MULT_STEP).toFixed(2));
    }

    function getNextTrashLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.trashLarpMultLvl || 0;
        return Number((TRASH_LARP_FIRST_MULT + lvl * TRASH_LARP_MULT_STEP).toFixed(2));
    }

    function getTrashLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TRASH_LARP_BASE_COST * Math.pow(TRASH_LARP_COST_SCALE, s.trashLarpMultLvl || 0));
    }

    // Кімната 40 сходинки (Швидкість персонажа по сходинках та Офлайн-фарм)
    function getCharacterMoveSpeed(includeTemporaryPotions = true) {
        const s = initAuraLarpMonsterState();
        const bonusPct = (s.stepSpeedLvl || 0) * SPEED_UPG_STEP_PCT;
        const owned = s.ownedCrafts || {};
        const craftMult = (owned.windBoots ? 2 : (owned.rubberAccelerators ? 1.4 : 1));
        const potionMult = includeTemporaryPotions && s.potionEffects && s.potionEffects.runner > 0 ? 2 : 1;
        return Number((1.0 * (1 + bonusPct / 100) * craftMult * potionMult).toFixed(2));
    }

    function getNextCharacterMoveSpeed() {
        const s = initAuraLarpMonsterState();
        const nextBonusPct = ((s.stepSpeedLvl || 0) + 1) * SPEED_UPG_STEP_PCT;
        const owned = s.ownedCrafts || {};
        const craftMult = (owned.windBoots ? 2 : (owned.rubberAccelerators ? 1.4 : 1));
        const potionMult = s.potionEffects && s.potionEffects.runner > 0 ? 2 : 1;
        return Number(((1 + nextBonusPct / 100) * craftMult * potionMult).toFixed(2));
    }

    function getSpeedUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(SPEED_UPG_BASE_COST * Math.pow(SPEED_UPG_COST_SCALE, s.stepSpeedLvl || 0));
    }

    function getOfflineLarpPercent() {
        const s = initAuraLarpMonsterState();
        const clampedLvl = Math.min(OFFLINE_UPG_MAX_LVL, s.offlineLarpLvl || 0);
        return clampedLvl * OFFLINE_UPG_STEP_PCT;
    }

    function getNextOfflineLarpPercent() {
        return Math.min(100, getOfflineLarpPercent() + OFFLINE_UPG_STEP_PCT);
    }

    function getOfflineUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(OFFLINE_UPG_BASE_COST * Math.pow(OFFLINE_UPG_COST_SCALE, s.offlineLarpLvl || 0));
    }

    // Кімната 50 сходинки (Курочка, Когут, Золотий Когут та Пір'я) + вплив прокачок з 90 сходинки
    function getFeatherMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.featherMultLvl || 0;
        const base = lvl <= 0 ? 1.0 : Number((FEATHER_MULT_FIRST + (lvl - 1) * FEATHER_MULT_STEP).toFixed(2));
        return Number((base * (s.potionEffects && s.potionEffects.feather > 0 ? 1.5 : 1)).toFixed(2));
    }

    function getNextFeatherMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.featherMultLvl || 0;
        return Number((FEATHER_MULT_FIRST + lvl * FEATHER_MULT_STEP).toFixed(2));
    }

    function getFeatherMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(FEATHER_MULT_BASE_COST * Math.pow(FEATHER_MULT_COST_SCALE, s.featherMultLvl || 0));
    }

    function getFeatherLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.featherLarpMultLvl || 0;
        if (lvl <= 0) return 1.0;
        return Number((FEATHER_LARP_FIRST + (lvl - 1) * FEATHER_LARP_STEP).toFixed(2));
    }

    function getNextFeatherLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.featherLarpMultLvl || 0;
        return Number((FEATHER_LARP_FIRST + lvl * FEATHER_LARP_STEP).toFixed(2));
    }

    function getFeatherLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(FEATHER_LARP_BASE_COST * Math.pow(FEATHER_LARP_COST_SCALE, s.featherLarpMultLvl || 0));
    }

    function getChickenClickDamage() {
        const s = initAuraLarpMonsterState();
        return CHICKEN_BASE_CLICK_DAMAGE + (s.mobDamageLvl || 0);
    }

    function getChickenRespawnDurationSec() {
        const s = initAuraLarpMonsterState();
        const reductionPct = Math.min(MOB_SPAWN_MAX_LVL, s.mobRespawnLvl || 0);
        return Math.max(1, Math.round(CHICKEN_BASE_RESPAWN_SEC * (1 - reductionPct / 100)));
    }

    // Кімната 60 сходинки (Шанси золотих та смарагдових сніжинок і сміття)
    function getGoldSnowChancePct() {
        const s = initAuraLarpMonsterState();
        return Number(((s.goldSnowLvl || 0) * GOLD_SNOW_STEP_PCT).toFixed(2));
    }

    function getGoldSnowUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(GOLD_SNOW_BASE_COST * Math.pow(GOLD_SNOW_COST_SCALE, s.goldSnowLvl || 0));
    }

    function getEmeraldSnowChancePct() {
        const s = initAuraLarpMonsterState();
        return Number(((s.emeraldSnowLvl || 0) * EMERALD_SNOW_STEP_PCT).toFixed(2));
    }

    function getEmeraldSnowUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(EMERALD_SNOW_BASE_COST * Math.pow(EMERALD_SNOW_COST_SCALE, s.emeraldSnowLvl || 0));
    }

    function getGoldTrashChancePct() {
        const s = initAuraLarpMonsterState();
        return Number(((s.goldTrashLvl || 0) * GOLD_TRASH_STEP_PCT).toFixed(2));
    }

    function getGoldTrashUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(GOLD_TRASH_BASE_COST * Math.pow(GOLD_TRASH_COST_SCALE, s.goldTrashLvl || 0));
    }

    function getEmeraldTrashChancePct() {
        const s = initAuraLarpMonsterState();
        return Number(((s.emeraldTrashLvl || 0) * EMERALD_TRASH_STEP_PCT).toFixed(2));
    }

    function getEmeraldTrashUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(EMERALD_TRASH_BASE_COST * Math.pow(EMERALD_TRASH_COST_SCALE, s.emeraldTrashLvl || 0));
    }

    // Кімната 70 сходинки (Вітаміни та Овочі)
    function getVitaminMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.vitaminMultLvl || 0;
        const base = lvl <= 0 ? 1.0 : Number((VITAMIN_MULT_FIRST + (lvl - 1) * VITAMIN_MULT_STEP).toFixed(2));
        return Number((base * (s.potionEffects && s.potionEffects.vitamins > 0 ? 1.5 : 1)).toFixed(2));
    }

    function getNextVitaminMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.vitaminMultLvl || 0;
        return Number((VITAMIN_MULT_FIRST + lvl * VITAMIN_MULT_STEP).toFixed(2));
    }

    function getVitaminMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(VITAMIN_MULT_BASE_COST * Math.pow(VITAMIN_MULT_COST_SCALE, s.vitaminMultLvl || 0));
    }

    function getMergeLv2ChancePct() {
        const s = initAuraLarpMonsterState();
        return Math.min(100, (s.mergeLv2ChanceLvl || 0) * MERGE_LV2_STEP_PCT);
    }

    function getNextMergeLv2ChancePct() {
        return Math.min(100, getMergeLv2ChancePct() + MERGE_LV2_STEP_PCT);
    }

    function getMergeLv2UpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(MERGE_LV2_BASE_COST * Math.pow(MERGE_LV2_COST_SCALE, s.mergeLv2ChanceLvl || 0));
    }

    function getMergeLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.mergeLarpMultLvl || 0;
        if (lvl <= 0) return 1.0;
        return Number((MERGE_LARP_FIRST + (lvl - 1) * MERGE_LARP_STEP).toFixed(2));
    }

    function getNextMergeLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.mergeLarpMultLvl || 0;
        return Number((MERGE_LARP_FIRST + lvl * MERGE_LARP_STEP).toFixed(2));
    }

    function getMergeLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(MERGE_LARP_BASE_COST * Math.pow(MERGE_LARP_COST_SCALE, s.mergeLarpMultLvl || 0));
    }

    // Кімната 80 сходинки (Сніжна буря + Прокачки мобів)
    function getStormDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((STORM_BASE_DURATION_MIN + (s.stormDurationLvl || 0) * STORM_DURATION_STEP_MIN).toFixed(1));
    }

    function getNextStormDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((STORM_BASE_DURATION_MIN + ((s.stormDurationLvl || 0) + 1) * STORM_DURATION_STEP_MIN).toFixed(1));
    }

    function getStormDurationUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(STORM_DURATION_BASE_COST * Math.pow(STORM_DURATION_COST_SCALE, s.stormDurationLvl || 0));
    }

    function getStormCooldownHours() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(STORM_COOLDOWN_MAX_LVL, s.stormCooldownLvl || 0);
        return Number(Math.max(0.5, STORM_BASE_COOLDOWN_HR - lvl * STORM_COOLDOWN_STEP_HR).toFixed(1));
    }

    function getNextStormCooldownHours() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(STORM_COOLDOWN_MAX_LVL, (s.stormCooldownLvl || 0) + 1);
        return Number(Math.max(0.5, STORM_BASE_COOLDOWN_HR - nextLvl * STORM_COOLDOWN_STEP_HR).toFixed(1));
    }

    function getStormCooldownUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(STORM_COOLDOWN_BASE_COST * Math.pow(STORM_COOLDOWN_COST_SCALE, s.stormCooldownLvl || 0));
    }

    function getStormSnowSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(STORM_SPAWN_MAX_LVL, s.stormSpeedLvl || 0);
        return Number(Math.max(0.03, STORM_BASE_SPAWN_SEC - lvl * STORM_SPAWN_STEP_SEC).toFixed(3));
    }

    function getNextStormSnowSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(STORM_SPAWN_MAX_LVL, (s.stormSpeedLvl || 0) + 1);
        return Number(Math.max(0.03, STORM_BASE_SPAWN_SEC - nextLvl * STORM_SPAWN_STEP_SEC).toFixed(3));
    }

    function getStormSpeedUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(STORM_SPAWN_BASE_COST * Math.pow(STORM_SPAWN_COST_SCALE, s.stormSpeedLvl || 0));
    }

    function getMobDamageUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(MOB_DMG_BASE_COST * Math.pow(MOB_DMG_COST_SCALE, s.mobDamageLvl || 0));
    }

    function getMobRespawnUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(MOB_SPAWN_BASE_COST * Math.pow(MOB_SPAWN_COST_SCALE, s.mobRespawnLvl || 0));
    }

    function isSnowstormActive() {
        const s = initAuraLarpMonsterState();
        return Boolean(s.stormActiveEndMs && getCurrentNowMs() < s.stormActiveEndMs);
    }

    function getEffectiveSnowSpawnInterval() {
        const baseInterval = getSnowSpawnInterval();
        if (isSnowstormActive()) {
            return Math.min(baseInterval, getStormSnowSpawnInterval());
        }
        return baseInterval;
    }

    // Кімната 110 сходинки (Прибиральник сміття для 30 кімнати)
    function getCleanerDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((CLEANER_BASE_DURATION_MIN + (s.cleanerDurationLvl || 0) * CLEANER_DURATION_STEP_MIN).toFixed(1));
    }

    function getNextCleanerDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((CLEANER_BASE_DURATION_MIN + ((s.cleanerDurationLvl || 0) + 1) * CLEANER_DURATION_STEP_MIN).toFixed(1));
    }

    function getCleanerDurationUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(CLEANER_DURATION_BASE_COST * Math.pow(CLEANER_DURATION_COST_SCALE, s.cleanerDurationLvl || 0));
    }

    function isCleanerActive() {
        const s = initAuraLarpMonsterState();
        return Boolean(s.cleanerActiveEndMs && getCurrentNowMs() < s.cleanerActiveEndMs);
    }

    // Кімната 120 сходинки (Буріння вниз — Камінь та 4 знаряддя)
    function getStoneMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.stoneMultLvl || 0);
    }

    function getNextStoneMultiplier() {
        return getStoneMultiplier() + 1;
    }

    function getStoneMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(STONE_MULT_BASE_COST * Math.pow(STONE_MULT_COST_SCALE, s.stoneMultLvl || 0));
    }

    function getStoneLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.stoneLarpMultLvl || 0;
        if (lvl <= 0) return 1.0;
        return Number((1.2 + (lvl - 1) * 0.2).toFixed(2));
    }

    function getNextStoneLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const lvl = s.stoneLarpMultLvl || 0;
        return Number((1.2 + lvl * 0.2).toFixed(2));
    }

    function getStoneLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(STONE_LARP_BASE_COST * Math.pow(STONE_LARP_COST_SCALE, s.stoneLarpMultLvl || 0));
    }

    function getDrill1CooldownSec() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(DRILL1_CD_MAX_LVL, s.drill1CdLvl || 0);
        return Number(Math.max(0.5, DRILL1_BASE_CD_SEC - lvl * DRILL1_CD_STEP_SEC).toFixed(1));
    }

    function getNextDrill1CooldownSec() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(DRILL1_CD_MAX_LVL, (s.drill1CdLvl || 0) + 1);
        return Number(Math.max(0.5, DRILL1_BASE_CD_SEC - nextLvl * DRILL1_CD_STEP_SEC).toFixed(1));
    }

    function getDrill1CdUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(DRILL1_CD_BASE_COST * Math.pow(DRILL1_CD_COST_SCALE, s.drill1CdLvl || 0));
    }

    function getDrill2CooldownMin() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(DRILL2_CD_MAX_LVL, s.drill2CdLvl || 0);
        return Number(Math.max(0.5, DRILL2_BASE_CD_MIN - lvl * DRILL2_CD_STEP_MIN).toFixed(1));
    }

    function getNextDrill2CooldownMin() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(DRILL2_CD_MAX_LVL, (s.drill2CdLvl || 0) + 1);
        return Number(Math.max(0.5, DRILL2_BASE_CD_MIN - nextLvl * DRILL2_CD_STEP_MIN).toFixed(1));
    }

    function getDrill2CdUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(DRILL2_CD_BASE_COST * Math.pow(DRILL2_CD_COST_SCALE, s.drill2CdLvl || 0));
    }

    function getDrill3CooldownMin() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(DRILL34_CD_MAX_LVL, s.drill3CdLvl || 0);
        return Number((DRILL3_BASE_CD_MIN * (1 - lvl * DRILL34_CD_REDUCTION_PER_LVL)).toFixed(2));
    }

    function getNextDrill3CooldownMin() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(DRILL34_CD_MAX_LVL, (s.drill3CdLvl || 0) + 1);
        return Number((DRILL3_BASE_CD_MIN * (1 - nextLvl * DRILL34_CD_REDUCTION_PER_LVL)).toFixed(2));
    }

    function getDrill3CdUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(DRILL3_CD_BASE_COST * Math.pow(DRILL34_CD_COST_SCALE, s.drill3CdLvl || 0));
    }

    function getDrill4CooldownHours() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(DRILL34_CD_MAX_LVL, s.drill4CdLvl || 0);
        return Number((DRILL4_BASE_CD_HR * (1 - lvl * DRILL34_CD_REDUCTION_PER_LVL)).toFixed(2));
    }

    function getNextDrill4CooldownHours() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(DRILL34_CD_MAX_LVL, (s.drill4CdLvl || 0) + 1);
        return Number((DRILL4_BASE_CD_HR * (1 - nextLvl * DRILL34_CD_REDUCTION_PER_LVL)).toFixed(2));
    }

    function getDrill4CdUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(DRILL4_CD_BASE_COST * Math.pow(DRILL34_CD_COST_SCALE, s.drill4CdLvl || 0));
    }

    // Кімната 130 сходинки (Телепортер)
    function getTeleportDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((TELEPORT_BASE_DURATION_MIN + (s.teleportDurationLvl || 0) * TELEPORT_DURATION_STEP_MIN).toFixed(1));
    }

    function getNextTeleportDurationMinutes() {
        const s = initAuraLarpMonsterState();
        return Number((TELEPORT_BASE_DURATION_MIN + ((s.teleportDurationLvl || 0) + 1) * TELEPORT_DURATION_STEP_MIN).toFixed(1));
    }

    function getTeleportDurationUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TELEPORT_DURATION_BASE_COST * Math.pow(TELEPORT_DURATION_COST_SCALE, s.teleportDurationLvl || 0));
    }

    function getTeleportCooldownHours() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(TELEPORT_COOLDOWN_MAX_LVL, s.teleportCooldownLvl || 0);
        return Number(Math.max(1.0, TELEPORT_BASE_COOLDOWN_HR - lvl * TELEPORT_COOLDOWN_STEP_HR).toFixed(1));
    }

    function getNextTeleportCooldownHours() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(TELEPORT_COOLDOWN_MAX_LVL, (s.teleportCooldownLvl || 0) + 1);
        return Number(Math.max(1.0, TELEPORT_BASE_COOLDOWN_HR - nextLvl * TELEPORT_COOLDOWN_STEP_HR).toFixed(1));
    }

    function getTeleportCooldownUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TELEPORT_COOLDOWN_BASE_COST * Math.pow(TELEPORT_COOLDOWN_COST_SCALE, s.teleportCooldownLvl || 0));
    }

    function getTeleportTravelSeconds() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(TELEPORT_TRAVEL_MAX_LVL, s.teleportTravelLvl || 0);
        return Math.max(1, TELEPORT_BASE_TRAVEL_SEC - lvl * TELEPORT_TRAVEL_STEP_SEC);
    }

    function getNextTeleportTravelSeconds() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(TELEPORT_TRAVEL_MAX_LVL, (s.teleportTravelLvl || 0) + 1);
        return Math.max(1, TELEPORT_BASE_TRAVEL_SEC - nextLvl * TELEPORT_TRAVEL_STEP_SEC);
    }

    function getTeleportTravelUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(TELEPORT_TRAVEL_BASE_COST * Math.pow(TELEPORT_TRAVEL_COST_SCALE, s.teleportTravelLvl || 0));
    }

    function isTeleporterActive() {
        const s = initAuraLarpMonsterState();
        return Boolean(s.teleportActiveEndMs && getCurrentNowMs() < s.teleportActiveEndMs);
    }

    // ------------------------------------------
    // КІМНАТА 140 СХОДИНКИ (ВОГНЯНІ СНІЖИНКИ)
    // ------------------------------------------
    // Трикутне зростання ціни: base * n * (n + 1) / 2, де n = lvl + 1
    // Для base = 10: 10, 30, 60, 100, 150... (+10*рівень прокачки)
    // Для base = 25: 25, 75, 150, 250, 375... (+25*рівень прокачки)
    function getTriangularCost(baseCost, currentLvl) {
        const n = (currentLvl || 0) + 1;
        return Math.round((baseCost * n * (n + 1)) / 2);
    }

    function getFireSnowMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.fireSnowMultLvl || 0);
    }

    function getNextFireSnowMultiplier() {
        return getFireSnowMultiplier() + 1;
    }

    function getFireSnowMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(FIRE_SNOW_MULT_BASE_COST, s.fireSnowMultLvl || 0);
    }

    function getFireSnowSnowBoostMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + (s.fireSnowSnowBoostLvl || 0) * 0.1).toFixed(2));
    }

    function getNextFireSnowSnowBoostMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + ((s.fireSnowSnowBoostLvl || 0) + 1) * 0.1).toFixed(2));
    }

    function getFireSnowSnowBoostUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(FIRE_SNOW_SNOW_BOOST_BASE_COST, s.fireSnowSnowBoostLvl || 0);
    }

    function getFireSnowLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + (s.fireSnowLarpLvl || 0) * 0.1).toFixed(2));
    }

    function getNextFireSnowLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + ((s.fireSnowLarpLvl || 0) + 1) * 0.1).toFixed(2));
    }

    function getFireSnowLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(FIRE_SNOW_LARP_BASE_COST, s.fireSnowLarpLvl || 0);
    }

    function getSnowExchangePreview() {
        const s = initAuraLarpMonsterState();
        const snowToSpend = Math.floor((s.snow || 0) * SNOW_EXCHANGE_PCT);
        const gainedFireSnow = Number(((snowToSpend / SNOW_TO_FIRE_SNOW_RATE) * getFireSnowMultiplier()).toFixed(4));
        return {
            snowToSpend: snowToSpend,
            gainedFireSnow: gainedFireSnow
        };
    }

    // ------------------------------------------
    // КІМНАТА 150 СХОДИНКИ (БОС ОРАНГУТАНГ)
    // ------------------------------------------
    function getOrangutanRespawnDurationSec() {
        const s = initAuraLarpMonsterState();
        const reductionPct = Math.min(MOB_SPAWN_MAX_LVL, s.mobRespawnLvl || 0);
        return Math.max(1, Math.round(ORANGUTAN_BASE_RESPAWN_SEC * (1 - reductionPct / 100)));
    }

    function getOrangutanBombCost() {
        const s = initAuraLarpMonsterState();
        const lvl = Math.min(ORANGUTAN_BOMB_MAX_LVL, s.orangutanBombCostLvl || 0);
        return Math.max(100, ORANGUTAN_BOMB_BASE_COST - lvl * ORANGUTAN_BOMB_COST_STEP);
    }

    function getNextOrangutanBombCost() {
        const s = initAuraLarpMonsterState();
        const nextLvl = Math.min(ORANGUTAN_BOMB_MAX_LVL, (s.orangutanBombCostLvl || 0) + 1);
        return Math.max(100, ORANGUTAN_BOMB_BASE_COST - nextLvl * ORANGUTAN_BOMB_COST_STEP);
    }

    function getOrangutanBombDamage() {
        return getChickenClickDamage() * ORANGUTAN_BOMB_DMG_MULT;
    }

    function getOrangutanHeadMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.orangutanHeadMultLvl || 0);
    }

    function getNextOrangutanHeadMultiplier() {
        return getOrangutanHeadMultiplier() + 1;
    }

    function getOrangutanHeadMultUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(1, s.orangutanHeadMultLvl || 0); // 1, 3, 6, 10, 15...
    }

    function getOrangutanBombCostUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(1, s.orangutanBombCostLvl || 0); // 1, 3, 6, 10, 15, 21
    }

    function getOrangutanLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + (s.orangutanLarpLvl || 0) * 0.2).toFixed(2));
    }

    function getNextOrangutanLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + ((s.orangutanLarpLvl || 0) + 1) * 0.2).toFixed(2));
    }

    function getOrangutanLarpUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return getTriangularCost(1, s.orangutanLarpLvl || 0); // 1, 3, 6, 10, 15...
    }

    // ------------------------------------------
    // КІМНАТА 160 СХОДИНКИ (КОГУТ ТА ЗОЛОТИЙ КОГУТ)
    // ------------------------------------------
    function getRoosterChancePct() {
        const s = initAuraLarpMonsterState();
        return Math.min(ROOSTER_CHANCE_MAX_LVL, s.roosterChanceLvl || 0);
    }

    function getRoosterChanceUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(ROOSTER_CHANCE_BASE_COST * Math.pow(ROOSTER_CHANCE_COST_SCALE, s.roosterChanceLvl || 0));
    }

    function getGoldenRoosterChancePct() {
        const s = initAuraLarpMonsterState();
        return Math.min(GOLDEN_ROOSTER_CHANCE_MAX_LVL, s.goldenRoosterChanceLvl || 0);
    }

    function getGoldenRoosterChanceUpgradeCost() {
        const s = initAuraLarpMonsterState();
        return Math.round(GOLDEN_ROOSTER_CHANCE_BASE_COST * Math.pow(GOLDEN_ROOSTER_CHANCE_COST_SCALE, s.goldenRoosterChanceLvl || 0));
    }

    // Перевірка ніку, який виключається з таблиць лідерів
    function isLartsuNickname(nameStr) {
        return typeof nameStr === 'string' && nameStr.trim().toLowerCase() === 'ларцу';
    }

    // x2 швидкості крафту/варіння означає вдвічі коротший час.
    function getAdvancedCraftDurationSec(recipe) {
        return recipe ? recipe.craftSec : 0;
    }

    function getAdvancedPotionBrewDurationSec(potion) {
        return potion ? potion.brewSec : 0;
    }


    function getBestOwnedTitle(s = initAuraLarpMonsterState()) {
        return TITLE_CONFIG.reduce((best, title) => {
            if ((s.titleCounts[title.id] || 0) <= 0) return best;
            return !best || title.mult > best.mult ? title : best;
        }, null);
    }

    function equipBestOwnedTitle(s = initAuraLarpMonsterState()) {
        const best = getBestOwnedTitle(s);
        s.activeTitleId = best ? best.id : null;
        return best;
    }

    function getActiveTitleMultiplier() {
        const title = equipBestOwnedTitle(initAuraLarpMonsterState());
        return title ? title.mult : 1;
    }

    function getBestOwnedTitleMultiplier() {
        const best = getBestOwnedTitle(initAuraLarpMonsterState());
        return best ? best.mult : 0;
    }

    function getMagicMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.magicMultLvl || 0);
    }

    function getMagicLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + (s.magicLarpLvl || 0) * 0.1).toFixed(2));
    }

    function getFishMultiplier() {
        const s = initAuraLarpMonsterState();
        return 1 + (s.fishMultLvl || 0);
    }

    // Кожен унікальний вид у рибному індексі додає +10% до кількості риби.
    function getFishIndexBonusMultiplier() {
        const s = initAuraLarpMonsterState();
        const discoveredTypes = FISH_CONFIG.filter(fish => Number((s.fishIndex || {})[fish.id] || 0) > 0).length;
        return Number((1 + discoveredTypes * 0.10).toFixed(2));
    }

    // Повертає найрідкісніший вид, який гравець хоча б один раз спіймав.
    // Менше базове значення chance означає рідкіснішу рибу.
    function getRarestCaughtFish(s = initAuraLarpMonsterState()) {
        const fishIndex = s && s.fishIndex && typeof s.fishIndex === 'object' ? s.fishIndex : {};
        let rarest = null;
        FISH_CONFIG.forEach(fish => {
            if (Number(fishIndex[fish.id] || 0) <= 0) return;
            if (!rarest || Number(fish.chance) < Number(rarest.chance)) rarest = fish;
        });
        return rarest;
    }

    function getFishLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        return Number((1 + (s.fishLarpLvl || 0) * 0.1).toFixed(2));
    }

    function getAchievementBonusMultiplier() {
        const s = initAuraLarpMonsterState();
        if ((s.maxUnlockedStep || 1) < 210) return 1;
        let additiveBonus = 0;
        ACHIEVEMENT_CONFIG.forEach(category => {
            const stat = Number(s[category.stat] || 0);
            category.tiers.forEach(tier => {
                if (stat >= tier.value) additiveBonus += tier.mult - 1;
            });
        });
        return Number((1 + additiveBonus).toFixed(4));
    }

    function getMagicSpawnInterval() {
        const s = initAuraLarpMonsterState();
        const concentration = Number(s.magicConcentration || 0);
        const match = MAGIC_SPAWN_INTERVALS.find(item => concentration >= item.min);
        return match ? match.sec : 10;
    }

    function getFishingBiteRange() {
        const c = Number(initAuraLarpMonsterState().fishConcentration || 0);
        if (c >= 80) return [2, 8];
        if (c >= 60) return [2, 10];
        if (c >= 40) return [2, 13];
        if (c >= 20) return [2, 19];
        if (c >= 6) return [5, 32];
        return [20, 120];
    }

    function getPotionLevel() {
        const total = initAuraLarpMonsterState().potionsBrewedTotal || 0;
        let level = 1;
        for (let lvl = 2; lvl <= 8; lvl++) if (total >= POTION_LEVEL_THRESHOLDS[lvl]) level = lvl;
        return level;
    }

    // Рівень 1: лише активне варіння; Lv.2–8 відкривають відповідно 1–7 місць у черзі.
    function getPotionQueueCapacity() {
        return Math.max(0, Math.min(7, getPotionLevel() - 1));
    }

    function startPotionBrew(s, potionId, now) {
        const potion = POTION_CONFIG.find(p => p.id === potionId);
        if (!potion) return false;
        s.potionBrewId = potion.id;
        s.potionBrewDurationSec = getAdvancedPotionBrewDurationSec(potion);
        s.potionBrewEndMs = now + s.potionBrewDurationSec * 1000;
        return true;
    }

    function startNextPotionFromQueue(s, now) {
        if (s.potionBrewId) return false;
        if (!Array.isArray(s.potionBrewQueue)) s.potionBrewQueue = [];
        while (s.potionBrewQueue.length) {
            const nextId = s.potionBrewQueue.shift();
            if (startPotionBrew(s, nextId, now)) return true;
        }
        return false;
    }

    function formatAdvancedDuration(sec) {
        const total = Math.max(0, Math.ceil(Number(sec) || 0));
        const hours = Math.floor(total / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const seconds = total % 60;
        if (hours > 0) return `${hours} год ${minutes} хв`;
        if (minutes > 0) return `${minutes} хв ${seconds} сек`;
        return `${seconds} сек`;
    }

    function getTitleOpeningDuration() {
        const s = initAuraLarpMonsterState();
        return Math.max(0.4, TITLE_OPEN_BASE_SEC - (s.titleUpgradeLvl || 0) * 0.1);
    }

    function getTitleUpgradeCost() {
        const lvl = initAuraLarpMonsterState().titleUpgradeLvl || 0;
        return Math.round(TITLE_UPGRADE_BASE_COST * Math.pow(TITLE_UPGRADE_COST_SCALE, lvl));
    }

    function getMagicMultUpgradeCost() {
        const lvl = initAuraLarpMonsterState().magicMultLvl || 0;
        return Math.round((MAGIC_MULT_BASE_COST + lvl * 100) * Math.pow(1.08, lvl));
    }

    function getMagicLarpUpgradeCost() {
        const lvl = initAuraLarpMonsterState().magicLarpLvl || 0;
        return Math.round((MAGIC_LARP_BASE_COST + lvl * 300) * Math.pow(1.12, lvl));
    }

    function getFishMultUpgradeCost() {
        const lvl = initAuraLarpMonsterState().fishMultLvl || 0;
        return Math.round((FISH_MULT_BASE_COST + lvl * 100) * Math.pow(1.09, lvl));
    }

    function getFishLarpUpgradeCost() {
        const lvl = initAuraLarpMonsterState().fishLarpLvl || 0;
        return Math.round((FISH_LARP_BASE_COST + lvl * 2500) * Math.pow(1.12, lvl));
    }

    // Загальний множник Ларпів (для поточної сходинки)
    function getTotalLarpMultiplier() {
        const stairMult = getStairMultiplier();
        const roomMult = getRoomLarpMultiplier();
        const snowLarpMult = getSnowLarpMultiplier();
        const trashLarpMult = getTrashLarpMultiplier();
        const featherLarpMult = getFeatherLarpMultiplier();
        const mergeLarpMult = getMergeLarpMultiplier();
        const stoneLarpMult = getStoneLarpMultiplier();
        const fireSnowLarpMult = getFireSnowLarpMultiplier();
        const orangutanLarpMult = getOrangutanLarpMultiplier();
        const titleMult = getActiveTitleMultiplier();
        const magicLarpMult = getMagicLarpMultiplier();
        const fishLarpMult = getFishLarpMultiplier();
        const achievementMult = getAchievementBonusMultiplier();
        const potionLarpMult = (initAuraLarpMonsterState().potionEffects || {}).larp > 0 ? 2 : 1;
        const addedLarpMult = getAddedLarpMultiplier();
        return Number((stairMult * roomMult * snowLarpMult * trashLarpMult * featherLarpMult * mergeLarpMult * stoneLarpMult * fireSnowLarpMult * orangutanLarpMult * titleMult * magicLarpMult * fishLarpMult * achievementMult * potionLarpMult * addedLarpMult).toFixed(4));
    }

    function getLarpPerSecond() {
        return BASE_LARP_PER_SEC * getTotalLarpMultiplier();
    }

    // Загальний множник та дохід Ларпів за НАЙВИЩОЮ відкритою сходинкою (для топу та оффлайн-заробітку)
    function getHighestStepTotalMultiplier(includeTemporaryPotions = true) {
        const highestStairMult = getHighestStairMultiplier();
        const roomMult = getRoomLarpMultiplier();
        const snowLarpMult = getSnowLarpMultiplier();
        const trashLarpMult = getTrashLarpMultiplier();
        const featherLarpMult = getFeatherLarpMultiplier();
        const mergeLarpMult = getMergeLarpMultiplier();
        const stoneLarpMult = getStoneLarpMultiplier();
        const fireSnowLarpMult = getFireSnowLarpMultiplier();
        const orangutanLarpMult = getOrangutanLarpMultiplier();
        const titleMult = getActiveTitleMultiplier();
        const magicLarpMult = getMagicLarpMultiplier();
        const fishLarpMult = getFishLarpMultiplier();
        const achievementMult = getAchievementBonusMultiplier();
        const potionLarpMult = includeTemporaryPotions && (initAuraLarpMonsterState().potionEffects || {}).larp > 0 ? 2 : 1;
        const addedLarpMult = getAddedLarpMultiplier();
        return Number((highestStairMult * roomMult * snowLarpMult * trashLarpMult * featherLarpMult * mergeLarpMult * stoneLarpMult * fireSnowLarpMult * orangutanLarpMult * titleMult * magicLarpMult * fishLarpMult * achievementMult * potionLarpMult * addedLarpMult).toFixed(4));
    }

    function getHighestStepLarpPerSecond(includeTemporaryPotions = true) {
        return BASE_LARP_PER_SEC * getHighestStepTotalMultiplier(includeTemporaryPotions);
    }

    // Зручне скорочення великих чисел (M, B, T, Qa, Qi, Sx, Sp, Oc, No, Dc)
    const COMPACT_SUFFIXES = [
        { threshold: 1e33, suffix: 'Dc' },
        { threshold: 1e30, suffix: 'No' },
        { threshold: 1e27, suffix: 'Oc' },
        { threshold: 1e24, suffix: 'Sp' },
        { threshold: 1e21, suffix: 'Sx' },
        { threshold: 1e18, suffix: 'Qi' },
        { threshold: 1e15, suffix: 'Qa' },
        { threshold: 1e12, suffix: 'T' },
        { threshold: 1e9,  suffix: 'B' },
        { threshold: 1e6,  suffix: 'M' }
    ];

    function formatCompactWithSuffixes(num, includeThousands) {
        const abs = Math.abs(num);
        for (let i = 0; i < COMPACT_SUFFIXES.length; i++) {
            const item = COMPACT_SUFFIXES[i];
            if (abs >= item.threshold) {
                return (num / item.threshold).toFixed(2) + item.suffix;
            }
        }
        if (includeThousands && abs >= 1e3) {
            return (num / 1e3).toFixed(2) + 'k';
        }
        return null;
    }

    // Візуально показуємо цілі значення валют
    function formatWholeNumber(val) {
        const whole = Math.floor(Math.max(0, Number(val) || 0));
        const compact = formatCompactWithSuffixes(whole, false);
        if (compact !== null) return compact;
        return whole.toLocaleString('uk-UA');
    }

    // Зручний формат для доходу в ларпах/сек (підтримує k, M, B, T, Qa, Qi, Sx, Sp...)
    function formatLarpRate(val) {
        const num = Math.max(0, Number(val) || 0);
        const compact = formatCompactWithSuffixes(num, true);
        if (compact !== null) return compact;
        if (Math.abs(num - Math.round(num)) < 1e-6) {
            return Math.round(num).toLocaleString('uk-UA');
        }
        return Number(num.toFixed(2)).toString();
    }

    function formatLarpValue(val) {
        return formatWholeNumber(val);
    }

    function formatSnowValue(val) {
        return formatWholeNumber(val);
    }

    function formatTrashValue(val) {
        return formatWholeNumber(val);
    }

    function formatFeatherValue(val) {
        return formatWholeNumber(val);
    }

    function formatVitaminValue(val) {
        return formatWholeNumber(val);
    }

    function formatStoneValue(val) {
        return formatWholeNumber(val);
    }

    function formatFireSnowValue(val) {
        return formatWholeNumber(val);
    }

    function formatOrangutanHeadValue(val) {
        return formatWholeNumber(val);
    }

    function formatMultValue(val) {
        const num = Number(val) || 0;
        const compact = formatCompactWithSuffixes(num, false);
        if (compact !== null) return compact;
        if (Math.abs(num - Math.round(num)) < 1e-6) {
            return Math.round(num).toString();
        }
        return Number(num.toFixed(2)).toString();
    }

    function formatArrivalSeconds(seconds) {
        const clamped = Math.max(0.1, Number(seconds) || 0);
        if (clamped >= 10) {
            return `${Math.ceil(clamped)} сек`;
        }
        return `${clamped.toFixed(1)} сек`;
    }

    function formatDurationUk(seconds) {
        seconds = Math.max(1, Math.floor(seconds));
        const days = Math.floor(seconds / 86400);
        const hrs = Math.floor((seconds % 86400) / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        const parts = [];
        if (days > 0) parts.push(`${days} дн`);
        if (hrs > 0) parts.push(`${hrs} год`);
        if (mins > 0) parts.push(`${mins} хв`);
        if (secs > 0 || parts.length === 0) parts.push(`${secs} сек`);
        return parts.join(' ');
    }

    function formatTimerMmSs(seconds) {
        seconds = Math.max(0, Math.ceil(seconds));
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        if (hrs > 0) {
            return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Повертає дані про валюту кімнати для поточної сходинки персонажа (якщо така існує)
    function getRoomCurrencyForStep(stepNumber) {
        const s = initAuraLarpMonsterState();
        if (stepNumber === 20) {
            return {
                icon: '❄️',
                name: 'Сніжинки',
                value: formatSnowValue(s.snow),
                color: '#38bdf8'
            };
        }
        if (stepNumber === 30) {
            return {
                icon: '🗑️',
                name: 'Сміття',
                value: formatTrashValue(s.trash),
                color: '#facc15'
            };
        }
        if (stepNumber === 50) {
            return {
                icon: '🪶',
                name: "Пір'я",
                value: formatFeatherValue(s.feathers),
                color: '#fb923c'
            };
        }
        if (stepNumber === 70) {
            return {
                icon: '💊',
                name: 'Вітаміни',
                value: formatVitaminValue(s.vitamins),
                color: '#4ade80'
            };
        }
        if (stepNumber === 120) {
            return {
                icon: '🪨',
                name: 'Камінь',
                value: formatStoneValue(s.stone),
                color: '#a8a29e'
            };
        }
        if (stepNumber === 140) {
            return {
                icon: '🔥❄️',
                name: 'Вогн. сніжинки',
                value: formatFireSnowValue(s.fireSnow),
                color: '#fb7185'
            };
        }
        if (stepNumber === 150) {
            return {
                icon: '🦧',
                name: 'Голови оранг.',
                value: formatOrangutanHeadValue(s.orangutanHeads),
                color: '#f59e0b'
            };
        }
        if (stepNumber === 170) return { icon: '🎖️', name: 'Титули', value: formatWholeNumber(s.titleOpenedTotal || 0), color: '#fbbf24' };
        if (stepNumber === 180) return { icon: '♻️', name: 'Матеріал', value: formatWholeNumber(s.recycledMaterial || 0), color: '#4ade80' };
        if (stepNumber === 190 || stepNumber === 200) return { icon: '✨', name: 'Магія', value: formatWholeNumber(s.magic || 0), color: '#c084fc' };
        if (stepNumber === 210) return { icon: '🏆', name: 'Досягнення', value: `x${formatMultValue(getAchievementBonusMultiplier())}`, color: '#facc15' };
        if (stepNumber === 220) return { icon: '🐟', name: 'Риба', value: formatWholeNumber(s.fish || 0), color: '#38bdf8' };
        return null;
    }

    // ------------------------------------------
    // СИНХРОНІЗАЦІЯ ТА РЕНДЕР ТОПІВ (FIREBASE, АВТООНОВЛЕННЯ КОЖНІ 3 СЕК)
    // ------------------------------------------
    function syncLarpLeaderboard(force) {
        if (!isMainGameReady()) return;
        const now = Date.now();
        if (!force && now - lastLeaderboardSyncMs < 3000) return;

        const root = getRootState();
        if (typeof dbAvailable === 'undefined' || !dbAvailable || !root.playerId || !root.nickname) return;

        const s = initAuraLarpMonsterState();
        lastLeaderboardSyncMs = now;

        // Якщо нік "Ларцу" — видаляємо з усіх топів локації та не записуємо туди
        if (isLartsuNickname(root.nickname)) {
            try {
                firebase.database().ref('leaderboard_aura_larp/' + root.playerId).remove();
                firebase.database().ref('leaderboard_aura_larp_current/' + root.playerId).remove();
            } catch (e) {}
            return;
        }

        const wholeCurrentLarp = Math.floor(s.larp || 0);
        const wholeTotalLarp = Math.floor(s.totalLarp || s.larp || 0);
        const wholeTotalSnow = Math.floor(s.totalSnow || s.snow || 0);
        const wholeTotalTrash = Math.floor(s.totalTrash || s.trash || 0);
        const wholeTotalFeathers = Math.floor(s.totalFeathers || s.feathers || 0);
        const wholeTotalVitamins = Math.floor(s.totalVitamins || s.vitamins || 0);
        const wholeTotalStone = Math.floor(s.totalStone || s.stone || 0);
        const wholeTotalFireSnow = Math.floor(s.totalFireSnow || s.fireSnow || 0);
        const wholeTotalOrangutanHeads = Math.floor(s.totalOrangutanHeads || s.orangutanHeads || 0);
        const highestIncomePerSec = Number(getHighestStepLarpPerSecond(false).toFixed(2));
        const rarestCaughtFish = getRarestCaughtFish(s);
        const bestOwnedTitle = getBestOwnedTitle(s);

        try {
            firebase.database().ref('leaderboard_aura_larp/' + root.playerId).set({
                name: root.nickname,
                highestStep: getHighestUnlockedStepNumber(),
                larpPerSec: highestIncomePerSec,
                totalLarp: wholeTotalLarp,
                currentLarp: wholeCurrentLarp,
                totalSnow: wholeTotalSnow,
                totalTrash: wholeTotalTrash,
                totalFeathers: wholeTotalFeathers,
                totalVitamins: wholeTotalVitamins,
                totalStone: wholeTotalStone,
                totalFireSnow: wholeTotalFireSnow,
                totalOrangutanHeads: wholeTotalOrangutanHeads,
                totalTitles: Math.floor(s.titleOpenedTotal || 0),
                bestTitleMult: Number(bestOwnedTitle ? bestOwnedTitle.mult : 0),
                bestTitleId: bestOwnedTitle ? bestOwnedTitle.id : null,
                bestTitleName: bestOwnedTitle ? bestOwnedTitle.name : null,
                bestTitleIcon: bestOwnedTitle ? bestOwnedTitle.icon : null,
                totalMagic: Math.floor(s.totalMagic || s.magic || 0),
                totalPotionsBrewed: Math.floor(s.potionsBrewedTotal || 0),
                totalFish: Math.floor(s.totalFish || s.fish || 0),
                totalMiceCollected: Math.floor(s.totalMiceCollected || 0),
                totalQuestTokensCollected: Math.floor(s.totalQuestTokensCollected || 0),
                rarestFishId: rarestCaughtFish ? rarestCaughtFish.id : null,
                rarestFishName: rarestCaughtFish ? rarestCaughtFish.name : null,
                rarestFishIcon: rarestCaughtFish ? rarestCaughtFish.icon : null,
                rarestFishChance: rarestCaughtFish ? Number(rarestCaughtFish.chance) : null,
                updatedAt: firebase.database.ServerValue.TIMESTAMP
            });

            firebase.database().ref('leaderboard_aura_larp_current/' + root.playerId).set({
                name: root.nickname,
                currentLarp: wholeCurrentLarp,
                updatedAt: firebase.database.ServerValue.TIMESTAMP
            });
        } catch (e) {}
    }

    function switchLeaderboardType(type) {
        activeLeaderboardType = type;
        renderAuraLarpMonsterUI(false);
    }

    function renderLarpLeaderboardList() {
        const listEl = document.getElementById('alm-leaderboard-list');
        if (!listEl) return;

        const prevScrollTop = listEl.scrollTop;
        const root = getRootState();
        const s = initAuraLarpMonsterState();
        const myId = root.playerId || 'local_player';
        const myName = root.nickname || 'Ви';
        const isMyNickLartsu = isLartsuNickname(myName);
        const myStats = {
            id: myId,
            name: myName,
            highestStep: getHighestUnlockedStepNumber(),
            larpPerSec: Number(getHighestStepLarpPerSecond(false).toFixed(2)),
            totalLarp: Math.floor(s.totalLarp || s.larp || 0),
            isPlayer: true
        };

        function formatMetric(player) {
            if (activeLeaderboardType === 'highestStep') {
                return `${player.highestStep || 1} сходинка`;
            }
            if (activeLeaderboardType === 'larpPerSec') {
                return `${formatLarpRate(player.larpPerSec || 0)} ларп/сек`;
            }
            return `${formatLarpValue(player.totalLarp || 0)} ларп`;
        }

        function sortPlayers(arr) {
            return arr.sort((a, b) => {
                if (activeLeaderboardType === 'highestStep') {
                    const diffStep = (b.highestStep || 1) - (a.highestStep || 1);
                    if (diffStep !== 0) return diffStep;
                    return (b.totalLarp || 0) - (a.totalLarp || 0);
                }
                if (activeLeaderboardType === 'larpPerSec') {
                    const diffRate = (b.larpPerSec || 0) - (a.larpPerSec || 0);
                    if (Math.abs(diffRate) > 1e-6) return diffRate;
                    return (b.totalLarp || 0) - (a.totalLarp || 0);
                }
                return (b.totalLarp || 0) - (a.totalLarp || 0);
            });
        }

        function renderRows(players, offlineNotice) {
            const targetEl = document.getElementById('alm-leaderboard-list');
            if (!targetEl) return;

            const filteredPlayers = players.filter(p => !isLartsuNickname(p.name));
            const sorted = sortPlayers(filteredPlayers).slice(0, 50);
            let html = '';

            if (offlineNotice) {
                html += `
                    <div class="alm-offline-banner" style="margin-bottom: 10px;">
                        <span>⚠️ Немає підключення до інтернету — показано локальний результат.</span>
                    </div>
                `;
            }

            if (sorted.length === 0) {
                html += `<div style="text-align: center; color: #94a3b8; padding: 24px;">Немає даних для відображення</div>`;
                targetEl.innerHTML = html;
                return;
            }

            sorted.forEach((p, idx) => {
                const rank = idx + 1;
                let rankBadge = `#${rank}`;
                if (rank === 1) rankBadge = '🥇';
                else if (rank === 2) rankBadge = '🥈';
                else if (rank === 3) rankBadge = '🥉';

                html += `
                    <div class="alm-lb-row ${p.isPlayer ? 'is-player' : ''}">
                        <div class="alm-lb-rank">${rankBadge}</div>
                        <div class="alm-lb-name">${p.name}${p.isPlayer ? ' (Ви)' : ''}</div>
                        <div class="alm-lb-val">${formatMetric(p)}</div>
                    </div>
                `;
            });

            targetEl.innerHTML = html;
            targetEl.scrollTop = prevScrollTop;
        }

        if (typeof dbAvailable === 'undefined' || !dbAvailable || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
            renderRows(isMyNickLartsu ? [] : [myStats], true);
            return;
        }

        syncLarpLeaderboard(true);

        firebase.database().ref('leaderboard_aura_larp').once('value', (snapshot) => {
            const data = snapshot.val();
            const map = {};

            if (data) {
                Object.keys(data).forEach(id => {
                    if (isLartsuNickname(data[id].name)) return;
                    map[id] = {
                        id: id,
                        name: data[id].name || 'Гравець',
                        highestStep: Number(data[id].highestStep || 1),
                        larpPerSec: Number(data[id].larpPerSec || 0),
                        totalLarp: Math.floor(Number(data[id].totalLarp || 0)),
                        isPlayer: id === myId
                    };
                });
            }

            if (!isMyNickLartsu) {
                map[myId] = myStats;
            } else {
                delete map[myId];
            }
            renderRows(Object.values(map), false);
        }, () => {
            renderRows(isMyNickLartsu ? [] : [myStats], true);
        });
    }

    function renderSideResourceLeaderboard(listElementId, fieldName, iconEmoji, myTotalValue) {
        const listEl = document.getElementById(listElementId);
        if (!listEl) return;

        const prevScrollTop = listEl.scrollTop;
        const root = getRootState();
        const myId = root.playerId || 'local_player';
        const myName = root.nickname || 'Ви';
        const isMyNickLartsu = isLartsuNickname(myName);
        const myEntry = {
            id: myId,
            name: myName,
            val: Math.floor(myTotalValue || 0),
            isPlayer: true
        };

        function draw(items) {
            const targetEl = document.getElementById(listElementId);
            if (!targetEl) return;

            const filteredItems = items.filter(p => !isLartsuNickname(p.name));
            const sorted = filteredItems.sort((a, b) => (b.val || 0) - (a.val || 0)).slice(0, 30);
            let html = '';
            sorted.forEach((p, idx) => {
                const rank = idx + 1;
                let badge = `#${rank}`;
                if (rank === 1) badge = '🥇';
                else if (rank === 2) badge = '🥈';
                else if (rank === 3) badge = '🥉';

                html += `
                    <div class="alm-snow-lb-row ${p.isPlayer ? 'is-player' : ''}">
                        <span class="alm-snow-lb-rank">${badge}</span>
                        <span class="alm-snow-lb-name">${p.name}${p.isPlayer ? ' (Ви)' : ''}</span>
                        <span class="alm-snow-lb-val">${iconEmoji} ${formatWholeNumber(p.val || 0)}</span>
                    </div>
                `;
            });
            targetEl.innerHTML = html || `<div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:10px;">Немає даних</div>`;
            targetEl.scrollTop = prevScrollTop;
        }

        if (typeof dbAvailable === 'undefined' || !dbAvailable || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
            draw(isMyNickLartsu ? [] : [myEntry]);
            return;
        }

        syncLarpLeaderboard(true);

        firebase.database().ref('leaderboard_aura_larp').once('value', (snapshot) => {
            const data = snapshot.val();
            const map = {};
            if (data) {
                Object.keys(data).forEach(id => {
                    if (isLartsuNickname(data[id].name)) return;
                    map[id] = {
                        id: id,
                        name: data[id].name || 'Гравець',
                        val: Math.floor(Number(data[id][fieldName] || 0)),
                        isPlayer: id === myId
                    };
                });
            }
            if (!isMyNickLartsu) {
                map[myId] = myEntry;
            } else {
                delete map[myId];
            }
            draw(Object.values(map));
        }, () => {
            draw(isMyNickLartsu ? [] : [myEntry]);
        });
    }

    function renderSnowLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-snow-lb-list', 'totalSnow', '❄️', s.totalSnow || s.snow || 0);
    }

    function renderTrashLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-trash-lb-list', 'totalTrash', '🗑️', s.totalTrash || s.trash || 0);
    }

    function renderFeatherLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-feather-lb-list', 'totalFeathers', '🪶', s.totalFeathers || s.feathers || 0);
    }

    function renderVitaminLeaderboardList() {
        const s = initAuraLarpMonsterState();
        const total = s.totalVitamins || s.vitamins || 0;
        // Один і той самий загальний рейтинг вітамінів показується в кімнатах 70 та 230.
        renderSideResourceLeaderboard('alm-vitamin-lb-list', 'totalVitamins', '💊', total);
        renderSideResourceLeaderboard('alm-vitamin-lb-list-230', 'totalVitamins', '💊', total);
    }

    function renderStoneLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-stone-lb-list', 'totalStone', '🪨', s.totalStone || s.stone || 0);
    }

    function renderFireSnowLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-firesnow-lb-list', 'totalFireSnow', '🔥❄️', s.totalFireSnow || s.fireSnow || 0);
    }

    function renderOrangutanHeadLeaderboardList() {
        const s = initAuraLarpMonsterState();
        renderSideResourceLeaderboard('alm-orangutan-lb-list', 'totalOrangutanHeads', '🦧', s.totalOrangutanHeads || s.orangutanHeads || 0);
    }

    // ------------------------------------------
    // ДІЇ ГРАВЦЯ (СХОДИ, КІМНАТИ, ТЕЛЕПОРТ ТА ПРОКАЧКИ)
    // ------------------------------------------
    function unlockNextStep() {
        const s = initAuraLarpMonsterState();
        const nextStep = s.maxUnlockedStep + 1;
        if (nextStep > MAX_STEP) return;

        const stepObj = STAIRS_CONFIG.find(item => item.step === nextStep);
        if (!stepObj || s.larp < stepObj.cost) return;

        s.larp = Number((s.larp - stepObj.cost).toFixed(4));
        s.maxUnlockedStep = nextStep;
        s.highestStep = Math.max(s.highestStep || 1, nextStep);
        s.teleportingToStep = null;
        s.teleportArrivalEndMs = null;
        s.targetStep = nextStep;
        if (s.currentStep === s.targetStep) {
            s.moveProgressSec = 0;
        }

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function moveToStep(stepNumber) {
        const s = initAuraLarpMonsterState();

        if (stepNumber === s.maxUnlockedStep + 1) {
            unlockNextStep();
            return;
        }

        if (stepNumber >= 1 && stepNumber <= s.maxUnlockedStep && (stepNumber !== s.targetStep || s.teleportingToStep)) {
            s.teleportingToStep = null;
            s.teleportArrivalEndMs = null;

            if (s.currentStep !== s.targetStep) {
                const vis = getVisualStepPosition();
                const goingUp = stepNumber > vis;
                if (goingUp) {
                    s.currentStep = Math.floor(vis);
                    s.moveProgressSec = vis - s.currentStep;
                } else {
                    s.currentStep = Math.ceil(vis);
                    s.moveProgressSec = s.currentStep - vis;
                }
            } else {
                s.moveProgressSec = 0;
            }

            s.targetStep = stepNumber;
            if (s.currentStep === s.targetStep) {
                s.moveProgressSec = 0;
            }
            persistAuraLarpState(true);
            if (isAuraLarpModeActive && activeLarpSubTab === 'room') {
                renderAuraLarpMonsterUI(false);
            } else {
                updateAllDynamicElements(true, false);
            }
        }
    }

    function teleportToRoomStep(roomStep) {
        const s = initAuraLarpMonsterState();
        if (!ROOM_STEPS.includes(roomStep)) return;
        if (s.maxUnlockedStep < roomStep) return;
        if (!isTeleporterActive()) return;
        if (s.currentStep === roomStep && s.targetStep === roomStep) return;

        const now = getCurrentNowMs();
        const travelMs = getTeleportTravelSeconds() * 1000;

        if (s.currentStep !== s.targetStep) {
            s.currentStep = Math.min(s.maxUnlockedStep, Math.max(1, Math.round(getVisualStepPosition())));
        }
        s.targetStep = s.currentStep;
        s.moveProgressSec = 0;

        s.teleportingToStep = roomStep;
        s.teleportArrivalEndMs = now + travelMs;

        activeRoomStep = roomStep;
        activeLarpSubTab = 'room';

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function openRoomAtStep(roomStep) {
        const s = initAuraLarpMonsterState();
        activeRoomStep = ROOM_STEPS.includes(roomStep) ? roomStep : 10;
        // Перемикання кімнати в інтерфейсі не зупиняє авто-відкривання титулів.
        // Воно зупиниться лише після фактичного переходу персонажа на іншу сходинку.
        if (activeRoomStep !== 220) fishIndexVisible = false;
        activeLarpSubTab = 'room';
        persistAuraLarpState(false);
        renderAuraLarpMonsterUI(false);
    }

    function goToRoom20FromStorm() {
        moveToStep(20);
        openRoomAtStep(20);
    }

    // Кімната 10 прокачка
    function buyRoomMultiplierUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 10 || s.currentStep !== 10 || s.targetStep !== 10) return;

        const cost = getRoomUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.roomMultLvl += 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 20 прокачки (Сніжинки)
    function buySnowMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 20 || s.currentStep !== 20 || s.targetStep !== 20) return;

        const cost = getSnowMultUpgradeCost();
        if (s.snow < cost) return;

        s.snow = Number((s.snow - cost).toFixed(4));
        s.snowMultLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buySnowSpeedUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 20 || s.currentStep !== 20 || s.targetStep !== 20) return;
        if ((s.snowSpeedLvl || 0) >= SNOW_SPEED_MAX_LVL) return;

        const cost = getSnowSpeedUpgradeCost();
        if (s.snow < cost) return;

        s.snow = Number((s.snow - cost).toFixed(4));
        s.snowSpeedLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buySnowLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 20 || s.currentStep !== 20 || s.targetStep !== 20) return;

        const cost = getSnowLarpUpgradeCost();
        if (s.snow < cost) return;

        s.snow = Number((s.snow - cost).toFixed(4));
        s.snowLarpMultLvl += 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 30 прокачки (Сміття)
    function buyTrashMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 30 || s.currentStep !== 30 || s.targetStep !== 30) return;

        const cost = getTrashMultUpgradeCost();
        if (s.trash < cost) return;

        s.trash = Number((s.trash - cost).toFixed(4));
        s.trashMultLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTrashSpeedUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 30 || s.currentStep !== 30 || s.targetStep !== 30) return;
        if ((s.trashSpeedLvl || 0) >= TRASH_SPEED_MAX_LVL) return;

        const cost = getTrashSpeedUpgradeCost();
        if (s.trash < cost) return;

        s.trash = Number((s.trash - cost).toFixed(4));
        s.trashSpeedLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTrashLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 30 || s.currentStep !== 30 || s.targetStep !== 30) return;

        const cost = getTrashLarpUpgradeCost();
        if (s.trash < cost) return;

        s.trash = Number((s.trash - cost).toFixed(4));
        s.trashLarpMultLvl += 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 40 прокачки (Швидкість та Офлайн макс 100 рівень)
    function buyStepSpeedUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 40 || s.currentStep !== 40 || s.targetStep !== 40) return;

        const cost = getSpeedUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.stepSpeedLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyOfflineLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 40 || s.currentStep !== 40 || s.targetStep !== 40) return;
        if ((s.offlineLarpLvl || 0) >= OFFLINE_UPG_MAX_LVL) return;

        const cost = getOfflineUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.offlineLarpLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 50 прокачки та атака Курочки / Когута / Золотого Когута
    function buyFeatherMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 50 || s.currentStep !== 50 || s.targetStep !== 50) return;

        const cost = getFeatherMultUpgradeCost();
        if (s.feathers < cost) return;

        s.feathers = Number((s.feathers - cost).toFixed(4));
        s.featherMultLvl += 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFeatherLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 50 || s.currentStep !== 50 || s.targetStep !== 50) return;

        const cost = getFeatherLarpUpgradeCost();
        if (s.feathers < cost) return;

        s.feathers = Number((s.feathers - cost).toFixed(4));
        s.featherLarpMultLvl += 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 60 прокачки (Шанси золотих х10 та смарагдових х1000 предметів)
    function buyGoldSnowUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 60 || s.currentStep !== 60 || s.targetStep !== 60) return;
        if ((s.goldSnowLvl || 0) >= GOLD_SNOW_MAX_LVL) return;

        const cost = getGoldSnowUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.goldSnowLvl = (s.goldSnowLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyEmeraldSnowUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 60 || s.currentStep !== 60 || s.targetStep !== 60) return;
        if ((s.emeraldSnowLvl || 0) >= EMERALD_SNOW_MAX_LVL) return;

        const cost = getEmeraldSnowUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.emeraldSnowLvl = (s.emeraldSnowLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyGoldTrashUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 60 || s.currentStep !== 60 || s.targetStep !== 60) return;
        if ((s.goldTrashLvl || 0) >= GOLD_TRASH_MAX_LVL) return;

        const cost = getGoldTrashUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.goldTrashLvl = (s.goldTrashLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyEmeraldTrashUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 60 || s.currentStep !== 60 || s.targetStep !== 60) return;
        if ((s.emeraldTrashLvl || 0) >= EMERALD_TRASH_MAX_LVL) return;

        const cost = getEmeraldTrashUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.emeraldTrashLvl = (s.emeraldTrashLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 70 прокачки (Вітаміни та Овочі)
    function buyVitaminMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 70 || s.currentStep !== 70 || s.targetStep !== 70) return;

        const cost = getVitaminMultUpgradeCost();
        if (s.vitamins < cost) return;

        s.vitamins = Number((s.vitamins - cost).toFixed(4));
        s.vitaminMultLvl = (s.vitaminMultLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyMergeLv2Upgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 70 || s.currentStep !== 70 || s.targetStep !== 70) return;
        if ((s.mergeLv2ChanceLvl || 0) >= MERGE_LV2_MAX_LVL) return;

        const cost = getMergeLv2UpgradeCost();
        if (s.vitamins < cost) return;

        s.vitamins = Number((s.vitamins - cost).toFixed(4));
        s.mergeLv2ChanceLvl = (s.mergeLv2ChanceLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyMergeLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 70 || s.currentStep !== 70 || s.targetStep !== 70) return;

        const cost = getMergeLarpUpgradeCost();
        if (s.vitamins < cost) return;

        s.vitamins = Number((s.vitamins - cost).toFixed(4));
        s.mergeLarpMultLvl = (s.mergeLarpMultLvl || 0) + 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 80 (Виклик сніжної бурі та прокачки бурі)
    function activateSnowstorm() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 80 || s.currentStep !== 80 || s.targetStep !== 80) return;

        const now = getCurrentNowMs();
        if (s.stormCooldownEndMs && now < s.stormCooldownEndMs) return;

        const durationMs = getStormDurationMinutes() * 60 * 1000;
        const cooldownMs = getStormCooldownHours() * 3600 * 1000;

        s.stormActiveEndMs = now + durationMs;
        s.stormCooldownEndMs = now + cooldownMs;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyStormDurationUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 80 || s.currentStep !== 80 || s.targetStep !== 80) return;

        const cost = getStormDurationUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.stormDurationLvl = (s.stormDurationLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyStormCooldownUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 80 || s.currentStep !== 80 || s.targetStep !== 80) return;
        if ((s.stormCooldownLvl || 0) >= STORM_COOLDOWN_MAX_LVL) return;

        const cost = getStormCooldownUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.stormCooldownLvl = (s.stormCooldownLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyStormSpeedUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 80 || s.currentStep !== 80 || s.targetStep !== 80) return;
        if ((s.stormSpeedLvl || 0) >= STORM_SPAWN_MAX_LVL) return;

        const cost = getStormSpeedUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.stormSpeedLvl = (s.stormSpeedLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 90 (Прокачки мобів)
    function buyMobDamageUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 90 || s.currentStep !== 90 || s.targetStep !== 90) return;
        if ((s.mobDamageLvl || 0) >= MOB_DMG_MAX_LVL) return;

        const cost = getMobDamageUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.mobDamageLvl = (s.mobDamageLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyMobRespawnUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 90 || s.currentStep !== 90 || s.targetStep !== 90) return;
        if ((s.mobRespawnLvl || 0) >= MOB_SPAWN_MAX_LVL) return;

        const cost = getMobRespawnUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.mobRespawnLvl = (s.mobRespawnLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 110 (Прибиральник сміття для 30 кімнати)
    function activateRoomCleaner() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 110 || s.currentStep !== 110 || s.targetStep !== 110) return;

        const now = getCurrentNowMs();
        if (s.cleanerCooldownEndMs && now < s.cleanerCooldownEndMs) return;

        const durationMs = getCleanerDurationMinutes() * 60 * 1000;
        const cooldownMs = CLEANER_COOLDOWN_HR * 3600 * 1000;

        s.cleanerActiveEndMs = now + durationMs;
        s.cleanerCooldownEndMs = now + cooldownMs;

        collectAllActiveTrashByCleaner();

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyCleanerDurationUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 110 || s.currentStep !== 110 || s.targetStep !== 110) return;

        const cost = getCleanerDurationUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.cleanerDurationLvl = (s.cleanerDurationLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 120 (Буріння вниз — Камінь та 4 знаряддя)
    function useDrillTool(toolNumber) {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;

        const now = getCurrentNowMs();
        const stoneMult = getStoneMultiplier();
        let gainedStone = 0;
        let depthGain = 0;

        if (toolNumber === 1) {
            if (s.drill1ReadyAtMs && now < s.drill1ReadyAtMs) return;
            gainedStone = DRILL1_BASE_STONE * stoneMult;
            depthGain = 1;
            s.drill1ReadyAtMs = now + getDrill1CooldownSec() * 1000;
        } else if (toolNumber === 2) {
            if (!s.drill2Unlocked) return;
            if (s.drill2ReadyAtMs && now < s.drill2ReadyAtMs) return;
            gainedStone = DRILL2_BASE_STONE * stoneMult;
            depthGain = 25;
            s.drill2ReadyAtMs = now + getDrill2CooldownMin() * 60 * 1000;
        } else if (toolNumber === 3) {
            if (!s.ownedCrafts || !s.ownedCrafts.drillInstallation) return;
            if (s.drill3ReadyAtMs && now < s.drill3ReadyAtMs) return;
            gainedStone = 2000 * stoneMult;
            s.drill3ReadyAtMs = now + getDrill3CooldownMin() * 60 * 1000;
        } else if (toolNumber === 4) {
            if (!s.ownedCrafts || !s.ownedCrafts.giantDeepDrill) return;
            if (s.drill4ReadyAtMs && now < s.drill4ReadyAtMs) return;
            gainedStone = 5000 * stoneMult;
            s.drill4ReadyAtMs = now + getDrill4CooldownHours() * 60 * 60 * 1000;
        } else {
            return;
        }
        s.stone = Number((s.stone + gainedStone).toFixed(4));
        s.totalStone = Number((s.totalStone + gainedStone).toFixed(4));
        s.drillDepthMeters = (s.drillDepthMeters || 0) + depthGain;

        const zoneEl = document.getElementById('alm-drill-zone');
        if (zoneEl) {
            const pop = document.createElement('div');
            pop.className = 'alm-drill-pop';
            pop.style.left = '50%';
            pop.style.top = '36%';
            pop.textContent = `+${formatStoneValue(gainedStone)} 🪨${depthGain > 0 ? `  (⬇️ +${depthGain} м)` : ''}`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 850);
        }

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function unlockDrillTool2() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;
        if (s.drill2Unlocked) return;
        if (s.stone < DRILL2_UNLOCK_STONE) return;

        s.stone = Number((s.stone - DRILL2_UNLOCK_STONE).toFixed(4));
        s.drill2Unlocked = true;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyStoneMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;

        const cost = getStoneMultUpgradeCost();
        if (s.stone < cost) return;

        s.stone = Number((s.stone - cost).toFixed(4));
        s.stoneMultLvl = (s.stoneMultLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyStoneLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;

        const cost = getStoneLarpUpgradeCost();
        if (s.stone < cost) return;

        s.stone = Number((s.stone - cost).toFixed(4));
        s.stoneLarpMultLvl = (s.stoneLarpMultLvl || 0) + 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyDrill1CdUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;
        if ((s.drill1CdLvl || 0) >= DRILL1_CD_MAX_LVL) return;

        const cost = getDrill1CdUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.drill1CdLvl = (s.drill1CdLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyDrill2CdUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;
        if (!s.drill2Unlocked) return;
        if ((s.drill2CdLvl || 0) >= DRILL2_CD_MAX_LVL) return;

        const cost = getDrill2CdUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.drill2CdLvl = (s.drill2CdLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyDrill3CdUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;
        if (!s.ownedCrafts || !s.ownedCrafts.drillInstallation) return;
        if ((s.drill3CdLvl || 0) >= DRILL34_CD_MAX_LVL) return;

        const cost = getDrill3CdUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.drill3CdLvl = (s.drill3CdLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyDrill4CdUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 120 || s.currentStep !== 120 || s.targetStep !== 120) return;
        if (!s.ownedCrafts || !s.ownedCrafts.giantDeepDrill) return;
        if ((s.drill4CdLvl || 0) >= DRILL34_CD_MAX_LVL) return;

        const cost = getDrill4CdUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.drill4CdLvl = (s.drill4CdLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // Кімната 130 (Телепортер)
    function activateTeleporter() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 130 || s.currentStep !== 130 || s.targetStep !== 130) return;

        const now = getCurrentNowMs();
        if (s.teleportCooldownEndMs && now < s.teleportCooldownEndMs) return;

        const durationMs = getTeleportDurationMinutes() * 60 * 1000;
        const cooldownMs = getTeleportCooldownHours() * 3600 * 1000;

        s.teleportActiveEndMs = now + durationMs;
        s.teleportCooldownEndMs = now + cooldownMs;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTeleportDurationUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 130 || s.currentStep !== 130 || s.targetStep !== 130) return;

        const cost = getTeleportDurationUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.teleportDurationLvl = (s.teleportDurationLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTeleportCooldownUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 130 || s.currentStep !== 130 || s.targetStep !== 130) return;
        if ((s.teleportCooldownLvl || 0) >= TELEPORT_COOLDOWN_MAX_LVL) return;

        const cost = getTeleportCooldownUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.teleportCooldownLvl = (s.teleportCooldownLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTeleportTravelUpgrade() {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 130 || s.currentStep !== 130 || s.targetStep !== 130) return;
        if ((s.teleportTravelLvl || 0) >= TELEPORT_TRAVEL_MAX_LVL) return;

        const cost = getTeleportTravelUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.teleportTravelLvl = (s.teleportTravelLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    // ------------------------------------------
    // ДІЇ КІМНАТИ 140 (ОБМІН СНІЖИНОК ТА ПРОКАЧКИ ЗА ВОГНЯНІ СНІЖИНКИ)
    // ------------------------------------------
    function exchangeSnowForFireSnow() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(140)) return;

        const preview = getSnowExchangePreview();
        if (preview.snowToSpend <= 0 || preview.gainedFireSnow <= 0) return;

        s.snow = Number(Math.max(0, s.snow - preview.snowToSpend).toFixed(4));
        s.fireSnow = Number((s.fireSnow + preview.gainedFireSnow).toFixed(4));
        s.totalFireSnow = Number((s.totalFireSnow + preview.gainedFireSnow).toFixed(4));

        const zoneEl = document.getElementById('alm-firesnow-exchange-box');
        if (zoneEl) {
            const pop = document.createElement('div');
            pop.className = 'alm-drill-pop';
            pop.style.left = '50%';
            pop.style.top = '30%';
            pop.style.color = '#fb7185';
            const gainStr = preview.gainedFireSnow >= 1 ? formatMultValue(preview.gainedFireSnow) : preview.gainedFireSnow.toFixed(2);
            pop.textContent = `+${gainStr} 🔥❄️  (-${formatSnowValue(preview.snowToSpend)} ❄️)`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 850);
        }

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFireSnowMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(140)) return;

        const cost = getFireSnowMultUpgradeCost();
        if (s.fireSnow < cost) return;

        s.fireSnow = Number((s.fireSnow - cost).toFixed(4));
        s.fireSnowMultLvl = (s.fireSnowMultLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFireSnowSnowBoostUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(140)) return;

        const cost = getFireSnowSnowBoostUpgradeCost();
        if (s.fireSnow < cost) return;

        s.fireSnow = Number((s.fireSnow - cost).toFixed(4));
        s.fireSnowSnowBoostLvl = (s.fireSnowSnowBoostLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFireSnowLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(140)) return;

        const cost = getFireSnowLarpUpgradeCost();
        if (s.fireSnow < cost) return;

        s.fireSnow = Number((s.fireSnow - cost).toFixed(4));
        s.fireSnowLarpLvl = (s.fireSnowLarpLvl || 0) + 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    // ------------------------------------------
    // ДІЇ КІМНАТИ 150 (БОС ОРАНГУТАНГ: КНОПКИ, БОМБА ТА ПРОКАЧКИ)
    // ------------------------------------------
    function spawnOrangutanAttackButton() {
        const s = initAuraLarpMonsterState();
        const isRespawning = Boolean(s.orangutanRespawnEndMs && getCurrentNowMs() < s.orangutanRespawnEndMs);
        if (isRespawning || s.orangutanHp <= 0) return;
        if (activeOrangutanButtons.length >= MAX_ORANGUTAN_BTNS) return;

        // Позиціонуємо кнопочку навколо Орангутанга (по колу на відстані 31%..43% від центру арени)
        const angle = Math.random() * Math.PI * 2;
        const radiusPct = 31 + Math.random() * 12;
        const xPct = Math.min(88, Math.max(12, 50 + Math.cos(angle) * radiusPct));
        const yPct = Math.min(82, Math.max(22, 52 + Math.sin(angle) * (radiusPct * 0.85)));

        const btnObj = {
            id: nextOrangutanBtnId++,
            xPct: Number(xPct.toFixed(2)),
            yPct: Number(yPct.toFixed(2))
        };
        activeOrangutanButtons.push(btnObj);

        const arenaEl = document.getElementById('alm-orangutan-arena');
        if (arenaEl) {
            const btnEl = document.createElement('button');
            btnEl.className = 'alm-orangutan-target-btn';
            btnEl.dataset.orgBtnId = String(btnObj.id);
            btnEl.style.left = `${btnObj.xPct}%`;
            btnEl.style.top = `${btnObj.yPct}%`;
            btnEl.textContent = '👊 Удар!';
            btnEl.disabled = !canInteractWithRoom(150);
            btnEl.onclick = function (ev) {
                ev.stopPropagation();
                window.hitAuraLarpOrangutanBtn(btnObj.id, ev);
            };
            arenaEl.appendChild(btnEl);
        }
    }

    function handleOrangutanKill(arenaEl) {
        const s = initAuraLarpMonsterState();
        const droppedHeads = Math.round(1 * getOrangutanHeadMultiplier());
        s.orangutanHeads = Number((s.orangutanHeads + droppedHeads).toFixed(4));
        s.totalOrangutanHeads = Number((s.totalOrangutanHeads + droppedHeads).toFixed(4));
        s.orangutanKills = (s.orangutanKills || 0) + 1;
        s.orangutanRespawnEndMs = getCurrentNowMs() + getOrangutanRespawnDurationSec() * 1000;
        activeOrangutanButtons = [];
        orangutanBtnSpawnAccumSec = 0;

        if (arenaEl) {
            const lootPop = document.createElement('div');
            lootPop.className = 'alm-feather-loot-pop';
            lootPop.style.color = '#f59e0b';
            lootPop.textContent = `+${formatOrangutanHeadValue(droppedHeads)} 🦧`;
            arenaEl.appendChild(lootPop);
            setTimeout(() => {
                if (lootPop.parentNode) lootPop.parentNode.removeChild(lootPop);
            }, 1100);
        }

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function hitOrangutanButton(btnId, event) {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(150)) return;
        if (s.orangutanRespawnEndMs || s.orangutanHp <= 0) return;

        const idx = activeOrangutanButtons.findIndex(b => b.id === btnId);
        if (idx === -1) return;

        const btnData = activeOrangutanButtons[idx];
        activeOrangutanButtons.splice(idx, 1);

        const arenaEl = document.getElementById('alm-orangutan-arena');
        if (arenaEl) {
            const domBtn = arenaEl.querySelector(`.alm-orangutan-target-btn[data-org-btn-id="${btnId}"]`);
            if (domBtn) domBtn.remove();
        }

        const dmg = getChickenClickDamage(); // Шкода як прокачано у 90 кімнаті
        s.orangutanHp = Math.max(0, s.orangutanHp - dmg);

        const bossEl = document.getElementById('alm-orangutan-boss-visual');
        if (bossEl) {
            bossEl.classList.remove('hit');
            void bossEl.offsetWidth;
            bossEl.classList.add('hit');
        }

        if (arenaEl) {
            const dmgPop = document.createElement('div');
            dmgPop.className = 'alm-dmg-pop';
            dmgPop.style.left = `${btnData.xPct}%`;
            dmgPop.style.top = `${btnData.yPct}%`;
            dmgPop.textContent = `-${dmg}`;
            arenaEl.appendChild(dmgPop);
            setTimeout(() => {
                if (dmgPop.parentNode) dmgPop.parentNode.removeChild(dmgPop);
            }, 600);
        }

        if (s.orangutanHp <= 0) {
            handleOrangutanKill(arenaEl);
        } else {
            updateOrangutanDynamicHud();
        }
    }

    function onOrangutanDirectClick() {
        // Кліками по самому Орангутангу шкоди не завдається — лише підказка
        const arenaEl = document.getElementById('alm-orangutan-arena');
        if (!arenaEl) return;
        const pop = document.createElement('div');
        pop.className = 'alm-dmg-pop';
        pop.style.left = '50%';
        pop.style.top = '38%';
        pop.style.color = '#94a3b8';
        pop.style.fontSize = '0.82rem';
        pop.textContent = '🛡️ Тисніть на кнопочки навколо!';
        arenaEl.appendChild(pop);
        setTimeout(() => {
            if (pop.parentNode) pop.parentNode.removeChild(pop);
        }, 700);
    }

    function throwOrangutanBomb() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(150)) return;
        const now = getCurrentNowMs();
        if (s.orangutanRespawnEndMs || s.orangutanHp <= 0) return;
        if (s.orangutanBombCooldownEndMs && now < s.orangutanBombCooldownEndMs) return;

        const bombCost = getOrangutanBombCost();
        if (s.fireSnow < bombCost) return;

        const bombDmg = getOrangutanBombDamage();
        s.fireSnow = Number((s.fireSnow - bombCost).toFixed(4));
        s.orangutanBombCooldownEndMs = now + ORANGUTAN_BOMB_COOLDOWN_SEC * 1000;
        s.orangutanHp = Math.max(0, s.orangutanHp - bombDmg);

        const arenaEl = document.getElementById('alm-orangutan-arena');
        if (arenaEl) {
            const pop = document.createElement('div');
            pop.className = 'alm-dmg-pop';
            pop.style.left = '50%';
            pop.style.top = '45%';
            pop.style.color = '#fb7185';
            pop.style.fontSize = '1.2rem';
            pop.textContent = `💣 -${formatWholeNumber(bombDmg)} HP!`;
            arenaEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 900);
        }

        if (s.orangutanHp <= 0) {
            handleOrangutanKill(arenaEl);
        } else {
            persistAuraLarpState(true);
            renderAuraLarpMonsterUI(false);
        }
    }

    function buyOrangutanHeadMultUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(150)) return;

        const cost = getOrangutanHeadMultUpgradeCost();
        if (s.orangutanHeads < cost) return;

        s.orangutanHeads = Number((s.orangutanHeads - cost).toFixed(4));
        s.orangutanHeadMultLvl = (s.orangutanHeadMultLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyOrangutanBombCostUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(150)) return;
        if ((s.orangutanBombCostLvl || 0) >= ORANGUTAN_BOMB_MAX_LVL) return;

        const cost = getOrangutanBombCostUpgradeCost();
        if (s.orangutanHeads < cost) return;

        s.orangutanHeads = Number((s.orangutanHeads - cost).toFixed(4));
        s.orangutanBombCostLvl = (s.orangutanBombCostLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyOrangutanLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(150)) return;

        const cost = getOrangutanLarpUpgradeCost();
        if (s.orangutanHeads < cost) return;

        s.orangutanHeads = Number((s.orangutanHeads - cost).toFixed(4));
        s.orangutanLarpLvl = (s.orangutanLarpLvl || 0) + 1;

        persistAuraLarpState(true);
        syncLarpLeaderboard(true);
        renderAuraLarpMonsterUI(false);
    }

    function updateOrangutanDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();

        const hpFill = document.getElementById('alm-orangutan-hp-fill');
        const hpText = document.getElementById('alm-orangutan-hp-text');
        const headsBalEl = document.getElementById('alm-orangutan-heads-balance');
        const headsTotalEl = document.getElementById('alm-orangutan-heads-total');
        const fireBalEl = document.getElementById('alm-orangutan-firesnow-balance');
        const timerEl = document.getElementById('alm-orangutan-respawn-timer');
        const bombBtn = document.getElementById('alm-orangutan-bomb-btn');

        if (hpFill) {
            const pct = Math.max(0, Math.min(100, (s.orangutanHp / ORANGUTAN_MAX_HP) * 100));
            hpFill.style.width = `${pct}%`;
        }
        if (hpText) {
            hpText.textContent = `${formatWholeNumber(Math.ceil(s.orangutanHp))} / ${formatWholeNumber(ORANGUTAN_MAX_HP)} HP`;
        }
        if (headsBalEl) headsBalEl.textContent = formatOrangutanHeadValue(s.orangutanHeads);
        if (headsTotalEl) headsTotalEl.textContent = formatOrangutanHeadValue(s.totalOrangutanHeads);
        if (fireBalEl) fireBalEl.textContent = formatFireSnowValue(s.fireSnow);

        if (timerEl && s.orangutanRespawnEndMs) {
            const leftSec = Math.max(0, (s.orangutanRespawnEndMs - now) / 1000);
            timerEl.textContent = formatDurationUk(leftSec);
        }

        if (bombBtn) {
            const isRespawning = Boolean(s.orangutanRespawnEndMs && now < s.orangutanRespawnEndMs);
            const bombOnCd = Boolean(s.orangutanBombCooldownEndMs && now < s.orangutanBombCooldownEndMs);
            const bombCost = getOrangutanBombCost();
            const bombDmg = getOrangutanBombDamage();

            if (bombOnCd) {
                const leftSec = Math.max(0, (s.orangutanBombCooldownEndMs - now) / 1000);
                bombBtn.disabled = true;
                bombBtn.textContent = `💣 Бомба: КД ${formatTimerMmSs(leftSec)}`;
            } else {
                bombBtn.disabled = !(canInteractWithRoom(150) && !isRespawning && s.orangutanHp > 0 && s.fireSnow >= bombCost);
                bombBtn.textContent = `💣 Кинути бомбу (-${formatWholeNumber(bombDmg)} HP) • ${bombCost} 🔥❄️`;
            }
        }
    }

    // ------------------------------------------
    // ДІЇ КІМНАТИ 160 (КОГУТ ТА ЗОЛОТИЙ КОГУТ)
    // ------------------------------------------
    function buyRoosterChanceUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(160)) return;
        if ((s.roosterChanceLvl || 0) >= ROOSTER_CHANCE_MAX_LVL) return;

        const cost = getRoosterChanceUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.roosterChanceLvl = (s.roosterChanceLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyGoldenRoosterChanceUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(160)) return;
        if ((s.roostersKilled || 0) < GOLDEN_ROOSTER_REQUIRED_KILLS) return;
        if ((s.goldenRoosterChanceLvl || 0) >= GOLDEN_ROOSTER_CHANCE_MAX_LVL) return;

        const cost = getGoldenRoosterChanceUpgradeCost();
        if (s.larp < cost) return;

        s.larp = Number((s.larp - cost).toFixed(4));
        s.goldenRoosterChanceLvl = (s.goldenRoosterChanceLvl || 0) + 1;

        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function getCurrentNowMs() {
        return isGlobalTimeVerified ? (Date.now() + globalTimeOffsetMs) : Date.now();
    }

    function rollNextRoom50MobType() {
        const roosterChance = getRoosterChancePct() / 100;
        if (Math.random() < roosterChance) {
            const goldenChance = getGoldenRoosterChancePct() / 100;
            if (Math.random() < goldenChance) {
                return 'golden_rooster';
            }
            return 'rooster';
        }
        return 'chicken';
    }

    function attackChickenMob(event) {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 50 || s.currentStep !== 50 || s.targetStep !== 50) return;
        if (s.chickenRespawnEndMs || s.chickenHp <= 0) return;

        const mobCfg = getRoom50MobConfig(s.room50MobType);
        const dmg = getChickenClickDamage();
        s.chickenHp = Math.max(0, s.chickenHp - dmg);

        const arenaEl = document.getElementById('alm-chicken-arena');
        const mobBtn = document.getElementById('alm-chicken-mob-btn');
        if (mobBtn) {
            mobBtn.classList.remove('hit');
            void mobBtn.offsetWidth;
            mobBtn.classList.add('hit');
        }
        if (arenaEl) {
            const rect = arenaEl.getBoundingClientRect();
            const popX = event && event.clientX ? (event.clientX - rect.left) : (rect.width / 2);
            const popY = event && event.clientY ? (event.clientY - rect.top) : (rect.height / 2);
            const dmgPop = document.createElement('div');
            dmgPop.className = 'alm-dmg-pop';
            dmgPop.style.left = `${popX}px`;
            dmgPop.style.top = `${popY}px`;
            dmgPop.textContent = `-${dmg}`;
            arenaEl.appendChild(dmgPop);
            setTimeout(() => {
                if (dmgPop.parentNode) dmgPop.parentNode.removeChild(dmgPop);
            }, 600);
        }

        if (s.chickenHp <= 0) {
            const droppedFeathers = Math.round(CHICKEN_BASE_FEATHER_DROP * mobCfg.featherBonusMult * getFeatherMultiplier());
            s.feathers += droppedFeathers;
            s.totalFeathers += droppedFeathers;
            if (mobCfg.type === 'rooster' || mobCfg.type === 'golden_rooster') {
                s.roostersKilled = (s.roostersKilled || 0) + 1;
            }
            if (mobCfg.type === 'golden_rooster') s.goldenRoostersKilled = (s.goldenRoostersKilled || 0) + 1;
            s.chickenRespawnEndMs = getCurrentNowMs() + getChickenRespawnDurationSec() * 1000;

            if (arenaEl) {
                const lootPop = document.createElement('div');
                lootPop.className = 'alm-feather-loot-pop';
                lootPop.textContent = `+${formatFeatherValue(droppedFeathers)} 🪶`;
                arenaEl.appendChild(lootPop);
                setTimeout(() => {
                    if (lootPop.parentNode) lootPop.parentNode.removeChild(lootPop);
                }, 1100);
            }

            persistAuraLarpState(true);
            syncLarpLeaderboard(true);
            renderAuraLarpMonsterUI(false);
        } else {
            updateChickenDynamicHud();
        }
    }

    function updateChickenDynamicHud() {
        const s = initAuraLarpMonsterState();
        const mobCfg = getRoom50MobConfig(s.room50MobType);
        const hpFill = document.getElementById('alm-chicken-hp-fill');
        const hpText = document.getElementById('alm-chicken-hp-text');
        const balEl = document.getElementById('alm-feather-balance');
        const totalEl = document.getElementById('alm-feather-total');
        const timerEl = document.getElementById('alm-chicken-respawn-timer');

        if (hpFill) {
            const pct = Math.max(0, Math.min(100, (s.chickenHp / mobCfg.maxHp) * 100));
            hpFill.style.width = `${pct}%`;
        }
        if (hpText) {
            hpText.textContent = `${formatWholeNumber(Math.ceil(s.chickenHp))} / ${formatWholeNumber(mobCfg.maxHp)} HP`;
        }
        if (balEl) {
            balEl.textContent = formatFeatherValue(s.feathers);
        }
        if (totalEl) {
            totalEl.textContent = formatFeatherValue(s.totalFeathers);
        }
        if (timerEl && s.chickenRespawnEndMs) {
            const leftSec = Math.max(0, (s.chickenRespawnEndMs - getCurrentNowMs()) / 1000);
            timerEl.textContent = formatTimerMmSs(leftSec);
        }
    }

    function updateStormDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        const statusEl = document.getElementById('alm-storm-status-text');
        const btnEl = document.getElementById('alm-storm-activate-btn');
        const room20TimerEl = document.getElementById('alm-room20-storm-timer');

        const active = s.stormActiveEndMs && now < s.stormActiveEndMs;
        const onCooldown = s.stormCooldownEndMs && now < s.stormCooldownEndMs;

        if (room20TimerEl && active) {
            const leftSec = Math.max(0, (s.stormActiveEndMs - now) / 1000);
            room20TimerEl.textContent = formatTimerMmSs(leftSec);
        }

        if (!statusEl && !btnEl) return;

        if (active) {
            const leftSec = Math.max(0, (s.stormActiveEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#38bdf8;font-weight:900;">🌨️ Сніжна буря вирує! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `🌨️ Буря активна (${formatTimerMmSs(leftSec)})`;
            }
        } else if (onCooldown) {
            const cdLeftSec = Math.max(0, (s.stormCooldownEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#f59e0b;font-weight:800;">⏳ Перезарядка бурі: ${formatTimerMmSs(cdLeftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
            }
        } else {
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#4ade80;font-weight:800;">✅ Сніжна буря готова до запуску!</span>`;
            }
            if (btnEl) {
                btnEl.disabled = !canInteractWithRoom(80);
                btnEl.textContent = `🌨️ Викликати сніжну бурю (${getStormDurationMinutes()} хв)`;
            }
        }
    }

    function updateCleanerDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        const statusEl = document.getElementById('alm-cleaner-status-text');
        const btnEl = document.getElementById('alm-cleaner-activate-btn');
        const room30TimerEl = document.getElementById('alm-room30-cleaner-timer');

        const active = s.cleanerActiveEndMs && now < s.cleanerActiveEndMs;
        const onCooldown = s.cleanerCooldownEndMs && now < s.cleanerCooldownEndMs;

        if (room30TimerEl && active) {
            const leftSec = Math.max(0, (s.cleanerActiveEndMs - now) / 1000);
            room30TimerEl.textContent = formatTimerMmSs(leftSec);
        }

        if (!statusEl && !btnEl) return;

        if (active) {
            const leftSec = Math.max(0, (s.cleanerActiveEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#4ade80;font-weight:900;">🧹 Прибиральник працює у 30 кімнаті! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `🧹 Працює (${formatTimerMmSs(leftSec)})`;
            }
        } else if (onCooldown) {
            const cdLeftSec = Math.max(0, (s.cleanerCooldownEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#f59e0b;font-weight:800;">⏳ Відпочинок прибиральника: ${formatTimerMmSs(cdLeftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
            }
        } else {
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#4ade80;font-weight:800;">✅ Прибиральник готовий до роботи!</span>`;
            }
            if (btnEl) {
                btnEl.disabled = !canInteractWithRoom(110);
                btnEl.textContent = `🧹 Найняти прибиральника (${getCleanerDurationMinutes()} хв)`;
            }
        }
    }

    function updateDrillDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();

        const balEl = document.getElementById('alm-stone-balance');
        const totalEl = document.getElementById('alm-stone-total');
        const depthEl = document.getElementById('alm-drill-depth-val');
        if (balEl) balEl.textContent = formatStoneValue(s.stone);
        if (totalEl) totalEl.textContent = formatStoneValue(s.totalStone);
        if (depthEl) depthEl.textContent = `${formatWholeNumber(s.drillDepthMeters || 0)} м`;

        const canAct = canInteractWithRoom(120);

        const d1Btn = document.getElementById('alm-drill-tool-1-btn');
        const d1Status = document.getElementById('alm-drill-tool-1-status');
        if (d1Btn && d1Status) {
            if (s.drill1ReadyAtMs && now < s.drill1ReadyAtMs) {
                const leftSec = Math.max(0.1, (s.drill1ReadyAtMs - now) / 1000);
                d1Btn.disabled = true;
                d1Status.textContent = `⏳ ${leftSec.toFixed(1)} сек`;
            } else {
                d1Btn.disabled = !canAct;
                d1Status.textContent = canAct ? '⛏️ БУРИТИ' : '🚶 Підійдіть на 120 сх.';
            }
        }

        const d2Btn = document.getElementById('alm-drill-tool-2-btn');
        const d2Status = document.getElementById('alm-drill-tool-2-status');
        if (d2Btn && d2Status) {
            if (!s.drill2Unlocked) {
                d2Btn.disabled = !(canAct && s.stone >= DRILL2_UNLOCK_STONE);
                d2Status.textContent = `🪨 Купити: ${formatStoneValue(DRILL2_UNLOCK_STONE)} каміння`;
            } else if (s.drill2ReadyAtMs && now < s.drill2ReadyAtMs) {
                const leftSec = Math.max(0, (s.drill2ReadyAtMs - now) / 1000);
                d2Btn.disabled = true;
                d2Status.textContent = `⏳ ${formatTimerMmSs(leftSec)}`;
            } else {
                d2Btn.disabled = !canAct;
                d2Status.textContent = canAct ? '🛠️ БУРИТИ' : '🚶 Підійдіть на 120 сх.';
            }
        }

        [
            { n: 3, owned: Boolean(s.ownedCrafts && s.ownedCrafts.drillInstallation), ready: s.drill3ReadyAtMs, label: '🚜 БУРИТИ' },
            { n: 4, owned: Boolean(s.ownedCrafts && s.ownedCrafts.giantDeepDrill), ready: s.drill4ReadyAtMs, label: '🧨 БУРИТИ' }
        ].forEach(item => {
            const btn = document.getElementById(`alm-drill-tool-${item.n}-btn`);
            const status = document.getElementById(`alm-drill-tool-${item.n}-status`);
            if (!btn || !status) return;
            if (!item.owned) { btn.disabled = true; return; }
            if (item.ready && now < item.ready) {
                btn.disabled = true;
                status.textContent = `⏳ ${formatTimerMmSs((item.ready - now) / 1000)}`;
            } else {
                btn.disabled = !canAct;
                status.textContent = item.label;
            }
        });
    }

    function updateTeleporterDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        const statusEl = document.getElementById('alm-teleport-status-text');
        const btnEl = document.getElementById('alm-teleport-activate-btn');
        const stairsStatusEl = document.getElementById('alm-stairs-teleport-banner');

        const active = s.teleportActiveEndMs && now < s.teleportActiveEndMs;
        const onCooldown = s.teleportCooldownEndMs && now < s.teleportCooldownEndMs;

        if (stairsStatusEl) {
            if (s.teleportingToStep && s.teleportArrivalEndMs && now < s.teleportArrivalEndMs) {
                const arrLeft = Math.max(0.1, (s.teleportArrivalEndMs - now) / 1000);
                stairsStatusEl.innerHTML = `🌀 Телепортація до <b>${s.teleportingToStep} сходинки</b>... залишилось <b>${arrLeft.toFixed(1)} сек</b>`;
                stairsStatusEl.style.display = 'block';
            } else if (active) {
                const leftSec = Math.max(0, (s.teleportActiveEndMs - now) / 1000);
                stairsStatusEl.innerHTML = `🌀 Телепортер активний (<b>${formatTimerMmSs(leftSec)}</b>) — натисніть <b>🌀 ТП</b> біля будь-якої відкритої кімнати (${getTeleportTravelSeconds()} сек)`;
                stairsStatusEl.style.display = 'block';
            } else {
                stairsStatusEl.style.display = 'none';
            }
        }

        if (!statusEl && !btnEl) return;

        if (active) {
            const leftSec = Math.max(0, (s.teleportActiveEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#c084fc;font-weight:900;">🌀 Телепортер активний! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `🌀 Телепортер активний (${formatTimerMmSs(leftSec)})`;
            }
        } else if (onCooldown) {
            const cdLeftSec = Math.max(0, (s.teleportCooldownEndMs - now) / 1000);
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#f59e0b;font-weight:800;">⏳ Перезарядка телепортера: ${formatTimerMmSs(cdLeftSec)}</span>`;
            }
            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
            }
        } else {
            if (statusEl) {
                statusEl.innerHTML = `<span style="color:#4ade80;font-weight:800;">✅ Телепортер готовий до запуску!</span>`;
            }
            if (btnEl) {
                btnEl.disabled = !canInteractWithRoom(130);
                btnEl.textContent = `🌀 Активувати телепортер (${getTeleportDurationMinutes()} хв)`;
            }
        }
    }

    // ------------------------------------------
    // ЗОНА СНІЖИНОК (20 СХОДИНКА) + РІДКІСНІСТЬ З 60 КІМНАТИ
    // ------------------------------------------
    function rollSnowflakeRarity() {
        const emChance = getEmeraldSnowChancePct() / 100;
        const goldChance = getGoldSnowChancePct() / 100;
        const r = Math.random();
        if (r < emChance) return 'emerald';
        if (r < emChance + goldChance) return 'gold';
        return 'normal';
    }

    function spawnSnowflake() {
        if (activeSnowflakes.length >= MAX_SNOWFLAKES) return;

        const flake = {
            id: nextSnowflakeId++,
            xPct: Number((8 + Math.random() * 84).toFixed(2)),
            yPct: Number((16 + Math.random() * 72).toFixed(2)),
            rarity: rollSnowflakeRarity()
        };
        activeSnowflakes.push(flake);

        const zoneEl = document.getElementById('alm-snow-zone');
        if (zoneEl) {
            const el = document.createElement('div');
            const rarityClass = flake.rarity === 'emerald' ? ' emerald' : (flake.rarity === 'gold' ? ' gold' : '');
            el.className = 'alm-snowflake-item' + rarityClass;
            el.dataset.snowId = String(flake.id);
            el.style.left = `${flake.xPct}%`;
            el.style.top = `${flake.yPct}%`;
            el.textContent = flake.rarity === 'emerald' ? '❇️' : '❄️';
            zoneEl.appendChild(el);
        }

        const countEl = document.getElementById('alm-snow-active-count');
        if (countEl) countEl.textContent = `${activeSnowflakes.length} / ${MAX_SNOWFLAKES}`;
    }

    function collectSnowflakeById(id) {
        const s = initAuraLarpMonsterState();
        if (s.maxUnlockedStep < 20 || s.currentStep !== 20 || s.targetStep !== 20) return false;

        const idx = activeSnowflakes.findIndex(item => item.id === id);
        if (idx === -1) return false;

        const flake = activeSnowflakes[idx];
        activeSnowflakes.splice(idx, 1);

        let rarityMult = 1;
        if (flake.rarity === 'emerald') rarityMult = 1000;
        else if (flake.rarity === 'gold') rarityMult = 10;

        const gain = getSnowMultiplier() * rarityMult;
        s.snow = Number((s.snow + gain).toFixed(4));
        s.totalSnow = Number((s.totalSnow + gain).toFixed(4));

        const zoneEl = document.getElementById('alm-snow-zone');
        if (zoneEl) {
            const domFlake = zoneEl.querySelector(`.alm-snowflake-item[data-snow-id="${id}"]`);
            if (domFlake) domFlake.remove();

            const pop = document.createElement('div');
            const popRarityClass = flake.rarity === 'emerald' ? ' emerald' : (flake.rarity === 'gold' ? ' gold' : '');
            pop.className = 'alm-snow-pop' + popRarityClass;
            pop.style.left = `${flake.xPct}%`;
            pop.style.top = `${flake.yPct}%`;
            pop.textContent = `+${formatSnowValue(gain)} ${flake.rarity === 'emerald' ? '❇️' : '❄️'}`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 650);
        }

        updateSnowDynamicHud();
        return true;
    }

    function updateSnowDynamicHud() {
        const s = initAuraLarpMonsterState();
        const balEl = document.getElementById('alm-snow-balance');
        const totalEl = document.getElementById('alm-snow-total');
        const countEl = document.getElementById('alm-snow-active-count');

        if (balEl) balEl.textContent = formatSnowValue(s.snow);
        if (totalEl) totalEl.textContent = formatSnowValue(s.totalSnow);
        if (countEl) countEl.textContent = `${activeSnowflakes.length} / ${MAX_SNOWFLAKES}`;

        const multBtn = document.getElementById('alm-snow-upg-mult-btn');
        if (multBtn) multBtn.disabled = !(canInteractWithRoom(20) && s.snow >= getSnowMultUpgradeCost());

        const speedBtn = document.getElementById('alm-snow-upg-speed-btn');
        if (speedBtn) {
            const isMax = (s.snowSpeedLvl || 0) >= SNOW_SPEED_MAX_LVL;
            speedBtn.disabled = isMax || !(canInteractWithRoom(20) && s.snow >= getSnowSpeedUpgradeCost());
        }

        const larpBtn = document.getElementById('alm-snow-upg-larp-btn');
        if (larpBtn) larpBtn.disabled = !(canInteractWithRoom(20) && s.snow >= getSnowLarpUpgradeCost());
    }

    function handleSnowPointerDown(e) {
        if (!canInteractWithRoom(20)) return;
        isPointerSwipingSnow = true;
        handleSnowPointerSwipe(e);
    }

    function handleSnowPointerSwipe(e) {
        if (!isPointerSwipingSnow || !canInteractWithRoom(20)) return;
        const zoneEl = document.getElementById('alm-snow-zone');
        if (!zoneEl) return;

        const rect = zoneEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        if (px < 0 || py < 0 || px > rect.width || py > rect.height) return;

        const collectRadiusPx = 30;
        let collectedAny = false;

        for (let i = activeSnowflakes.length - 1; i >= 0; i--) {
            const flake = activeSnowflakes[i];
            const fx = (flake.xPct / 100) * rect.width;
            const fy = (flake.yPct / 100) * rect.height;
            const dist = Math.hypot(px - fx, py - fy);
            if (dist <= collectRadiusPx) {
                if (collectSnowflakeById(flake.id)) {
                    collectedAny = true;
                }
            }
        }

        if (collectedAny) {
            persistAuraLarpState(false);
        }
    }

    // ------------------------------------------
    // ЗОНА ПРИБИРАННЯ СМІТТЯ (30 СХОДИНКА) + ПРИБИРАЛЬНИК (110 СХОДИНКА)
    // ------------------------------------------
    function rollTrashRarity() {
        const emChance = getEmeraldTrashChancePct() / 100;
        const goldChance = getGoldTrashChancePct() / 100;
        const r = Math.random();
        if (r < emChance) return 'emerald';
        if (r < emChance + goldChance) return 'gold';
        return 'normal';
    }

    function getTrashItemGain(item) {
        let rarityMult = 1;
        if (item.rarity === 'emerald') rarityMult = 1000;
        else if (item.rarity === 'gold') rarityMult = 10;
        return getTrashMultiplier() * rarityMult;
    }

    function collectTrashItemByCleaner(item) {
        const s = initAuraLarpMonsterState();
        const gain = getTrashItemGain(item);
        s.trash = Number((s.trash + gain).toFixed(4));
        s.totalTrash = Number((s.totalTrash + gain).toFixed(4));

        const zoneEl = document.getElementById('alm-trash-zone');
        if (zoneEl) {
            const pop = document.createElement('div');
            const popRarityClass = item.rarity === 'emerald' ? ' emerald' : (item.rarity === 'gold' ? ' gold' : '');
            pop.className = 'alm-trash-pop' + popRarityClass;
            pop.style.left = `${item.xPct}%`;
            pop.style.top = `${item.yPct}%`;
            pop.textContent = `🧹 +${formatTrashValue(gain)} 🗑️`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 650);
        }
    }

    function collectAllActiveTrashByCleaner() {
        if (activeTrashItems.length === 0) return;
        const itemsCopy = activeTrashItems.slice();
        activeTrashItems = [];
        draggingTrashId = null;

        const zoneEl = document.getElementById('alm-trash-zone');
        if (zoneEl) {
            zoneEl.querySelectorAll('.alm-trash-item').forEach(el => el.remove());
        }

        itemsCopy.forEach(item => collectTrashItemByCleaner(item));
        updateTrashDynamicHud();
    }

    function spawnTrashItem() {
        const icon = TRASH_ICONS[Math.floor(Math.random() * TRASH_ICONS.length)];
        const item = {
            id: nextTrashId++,
            xPct: Number((10 + Math.random() * 80).toFixed(2)),
            yPct: Number((16 + Math.random() * 48).toFixed(2)),
            icon: icon,
            rarity: rollTrashRarity()
        };

        if (isCleanerActive()) {
            collectTrashItemByCleaner(item);
            updateTrashDynamicHud();
            return;
        }

        if (activeTrashItems.length >= MAX_TRASH_ITEMS) return;

        activeTrashItems.push(item);

        const zoneEl = document.getElementById('alm-trash-zone');
        if (zoneEl) {
            const el = document.createElement('div');
            const rarityClass = item.rarity === 'emerald' ? ' emerald' : (item.rarity === 'gold' ? ' gold' : '');
            el.className = 'alm-trash-item' + rarityClass;
            el.dataset.trashId = String(item.id);
            el.style.left = `${item.xPct}%`;
            el.style.top = `${item.yPct}%`;
            el.textContent = item.icon;
            zoneEl.appendChild(el);
        }

        const countEl = document.getElementById('alm-trash-active-count');
        if (countEl) countEl.textContent = `${activeTrashItems.length} / ${MAX_TRASH_ITEMS}`;
    }

    function handleTrashPointerDown(e) {
        if (!canInteractWithRoom(30)) return;
        const trashEl = e.target && e.target.closest ? e.target.closest('.alm-trash-item') : null;
        if (!trashEl) return;

        e.preventDefault();
        draggingTrashId = Number(trashEl.dataset.trashId);
        trashEl.style.zIndex = '25';
        trashEl.style.transform = 'translate(-50%, -50%) scale(1.22)';
    }

    function handleTrashPointerMove(e) {
        if (draggingTrashId === null) return;
        const zoneEl = document.getElementById('alm-trash-zone');
        if (!zoneEl) return;

        const rect = zoneEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const item = activeTrashItems.find(it => it.id === draggingTrashId);
        const domEl = zoneEl.querySelector(`.alm-trash-item[data-trash-id="${draggingTrashId}"]`);
        if (!item || !domEl) {
            draggingTrashId = null;
            return;
        }

        const xPct = Math.min(94, Math.max(6, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.min(92, Math.max(12, ((e.clientY - rect.top) / rect.height) * 100));
        item.xPct = Number(xPct.toFixed(2));
        item.yPct = Number(yPct.toFixed(2));

        domEl.style.left = `${item.xPct}%`;
        domEl.style.top = `${item.yPct}%`;

        const binEl = document.getElementById('alm-trash-bin');
        if (binEl) {
            const binRect = binEl.getBoundingClientRect();
            const isOverBin = (
                e.clientX >= binRect.left - 14 &&
                e.clientX <= binRect.right + 14 &&
                e.clientY >= binRect.top - 14 &&
                e.clientY <= binRect.bottom + 14
            );
            binEl.classList.toggle('bin-highlight', isOverBin);
        }
    }

    function handleTrashPointerUp(e) {
        if (draggingTrashId === null) return;
        const trashId = draggingTrashId;
        draggingTrashId = null;

        const zoneEl = document.getElementById('alm-trash-zone');
        const binEl = document.getElementById('alm-trash-bin');
        if (binEl) binEl.classList.remove('bin-highlight');

        if (!zoneEl) return;
        const domEl = zoneEl.querySelector(`.alm-trash-item[data-trash-id="${trashId}"]`);
        const idx = activeTrashItems.findIndex(it => it.id === trashId);

        if (domEl) {
            domEl.style.zIndex = '4';
            domEl.style.transform = 'translate(-50%, -50%) scale(1)';
        }

        if (idx === -1 || !binEl || !canInteractWithRoom(30)) return;

        const binRect = binEl.getBoundingClientRect();
        const droppedInBin = (
            e.clientX >= binRect.left - 16 &&
            e.clientX <= binRect.right + 16 &&
            e.clientY >= binRect.top - 16 &&
            e.clientY <= binRect.bottom + 16
        );

        if (droppedInBin) {
            const s = initAuraLarpMonsterState();
            const item = activeTrashItems[idx];
            activeTrashItems.splice(idx, 1);
            if (domEl) domEl.remove();

            const gain = getTrashItemGain(item);
            s.trash = Number((s.trash + gain).toFixed(4));
            s.totalTrash = Number((s.totalTrash + gain).toFixed(4));

            const pop = document.createElement('div');
            const popRarityClass = item.rarity === 'emerald' ? ' emerald' : (item.rarity === 'gold' ? ' gold' : '');
            pop.className = 'alm-trash-pop' + popRarityClass;
            pop.style.left = '50%';
            pop.style.top = '72%';
            pop.textContent = `+${formatTrashValue(gain)} ${item.rarity === 'emerald' ? '❇️' : (item.rarity === 'gold' ? '✨' : '🗑️')}`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 650);

            updateTrashDynamicHud();
            persistAuraLarpState(false);
        }
    }

    function updateTrashDynamicHud() {
        const s = initAuraLarpMonsterState();
        const balEl = document.getElementById('alm-trash-balance');
        const totalEl = document.getElementById('alm-trash-total');
        const countEl = document.getElementById('alm-trash-active-count');

        if (balEl) balEl.textContent = formatTrashValue(s.trash);
        if (totalEl) totalEl.textContent = formatTrashValue(s.totalTrash);
        if (countEl) countEl.textContent = `${activeTrashItems.length} / ${MAX_TRASH_ITEMS}`;

        const multBtn = document.getElementById('alm-trash-upg-mult-btn');
        if (multBtn) multBtn.disabled = !(canInteractWithRoom(30) && s.trash >= getTrashMultUpgradeCost());

        const speedBtn = document.getElementById('alm-trash-upg-speed-btn');
        if (speedBtn) {
            const isMax = (s.trashSpeedLvl || 0) >= TRASH_SPEED_MAX_LVL;
            speedBtn.disabled = isMax || !(canInteractWithRoom(30) && s.trash >= getTrashSpeedUpgradeCost());
        }

        const larpBtn = document.getElementById('alm-trash-upg-larp-btn');
        if (larpBtn) larpBtn.disabled = !(canInteractWithRoom(30) && s.trash >= getTrashLarpUpgradeCost());
    }

    // ------------------------------------------
    // ЗОНА ОБ'ЄДНАННЯ ОВОЧІВ ТА ФРУКТІВ (70 СХОДИНКА — ВІТАМІНИ)
    // ------------------------------------------
    function getMergeMetaByLevel(lvl) {
        const numericLevel = Math.max(1, Math.floor(Number(lvl) || 1));
        const idx = Math.min(MERGE_HIERARCHY.length - 1, numericLevel - 1);
        const base = MERGE_HIERARCHY[idx];
        return numericLevel <= MERGE_HIERARCHY.length ? base : { level: numericLevel, icon: base.icon, name: `Реліквія ${numericLevel}` };
    }

    function getVitaminRewardForMerge(resultingLevel) {
        const baseVit = Math.pow(2, Math.max(0, resultingLevel - 2));
        return Math.round(baseVit * getVitaminMultiplier());
    }

    function spawnMergeItem() {
        if (activeMergeItems.length >= MAX_MERGE_ITEMS) return;

        const lv2Chance = getMergeLv2ChancePct() / 100;
        const spawnLevel = Math.random() < lv2Chance ? 2 : 1;

        const item = {
            id: nextMergeId++,
            xPct: Number((10 + Math.random() * 80).toFixed(2)),
            yPct: Number((18 + Math.random() * 68).toFixed(2)),
            level: spawnLevel
        };
        activeMergeItems.push(item);

        const zoneEl = document.getElementById('alm-merge-zone');
        if (zoneEl) {
            const meta = getMergeMetaByLevel(item.level);
            const el = document.createElement('div');
            el.className = 'alm-merge-item';
            el.dataset.mergeId = String(item.id);
            el.style.left = `${item.xPct}%`;
            el.style.top = `${item.yPct}%`;
            el.innerHTML = `<span class="alm-merge-emoji">${meta.icon}</span><span class="alm-merge-lvl-badge">Lv.${item.level}</span>`;
            zoneEl.appendChild(el);
        }

        const countEl = document.getElementById('alm-merge-active-count');
        if (countEl) countEl.textContent = `${activeMergeItems.length} / ${MAX_MERGE_ITEMS}`;
    }

    function handleMergePointerDown(e) {
        if (!canInteractWithRoom(70)) return;
        const itemEl = e.target && e.target.closest ? e.target.closest('.alm-merge-item') : null;
        if (!itemEl) return;

        e.preventDefault();
        draggingMergeId = Number(itemEl.dataset.mergeId);
        itemEl.classList.add('dragging');
        itemEl.style.zIndex = '25';
    }

    function findMatchingMergeTarget(draggedItem, clientX, clientY, zoneRect) {
        const matchRadiusPx = 42;
        let bestTarget = null;
        let bestDist = Infinity;

        for (let i = 0; i < activeMergeItems.length; i++) {
            const candidate = activeMergeItems[i];
            if (candidate.id === draggedItem.id) continue;
            if (candidate.level !== draggedItem.level) continue;
            if (candidate.level >= 999) continue;

            const cx = zoneRect.left + (candidate.xPct / 100) * zoneRect.width;
            const cy = zoneRect.top + (candidate.yPct / 100) * zoneRect.height;
            const dist = Math.hypot(clientX - cx, clientY - cy);

            if (dist <= matchRadiusPx && dist < bestDist) {
                bestDist = dist;
                bestTarget = candidate;
            }
        }
        return bestTarget;
    }

    function handleMergePointerMove(e) {
        if (draggingMergeId === null) return;
        const zoneEl = document.getElementById('alm-merge-zone');
        if (!zoneEl) return;

        const rect = zoneEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const item = activeMergeItems.find(it => it.id === draggingMergeId);
        const domEl = zoneEl.querySelector(`.alm-merge-item[data-merge-id="${draggingMergeId}"]`);
        if (!item || !domEl) {
            draggingMergeId = null;
            return;
        }

        const xPct = Math.min(93, Math.max(7, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.min(90, Math.max(14, ((e.clientY - rect.top) / rect.height) * 100));
        item.xPct = Number(xPct.toFixed(2));
        item.yPct = Number(yPct.toFixed(2));

        domEl.style.left = `${item.xPct}%`;
        domEl.style.top = `${item.yPct}%`;

        zoneEl.querySelectorAll('.alm-merge-item.merge-target-highlight').forEach(el => {
            el.classList.remove('merge-target-highlight');
        });

        const matchTarget = findMatchingMergeTarget(item, e.clientX, e.clientY, rect);
        if (matchTarget) {
            const targetDom = zoneEl.querySelector(`.alm-merge-item[data-merge-id="${matchTarget.id}"]`);
            if (targetDom) targetDom.classList.add('merge-target-highlight');
        }
    }

    function handleMergePointerUp(e) {
        if (draggingMergeId === null) return;
        const draggedId = draggingMergeId;
        draggingMergeId = null;

        const zoneEl = document.getElementById('alm-merge-zone');
        if (!zoneEl) return;

        zoneEl.querySelectorAll('.alm-merge-item.merge-target-highlight').forEach(el => {
            el.classList.remove('merge-target-highlight');
        });

        const domEl = zoneEl.querySelector(`.alm-merge-item[data-merge-id="${draggedId}"]`);
        if (domEl) {
            domEl.classList.remove('dragging');
            domEl.style.zIndex = '5';
        }

        if (!canInteractWithRoom(70)) return;

        const draggedIdx = activeMergeItems.findIndex(it => it.id === draggedId);
        if (draggedIdx === -1) return;

        const draggedItem = activeMergeItems[draggedIdx];
        const rect = zoneEl.getBoundingClientRect();
        const matchTarget = findMatchingMergeTarget(draggedItem, e.clientX, e.clientY, rect);

        if (matchTarget) {
            const s = initAuraLarpMonsterState();
            const newLevel = Math.min(999, matchTarget.level + 1);
            matchTarget.level = newLevel;

            activeMergeItems.splice(draggedIdx, 1);
            if (domEl) domEl.remove();

            const targetDom = zoneEl.querySelector(`.alm-merge-item[data-merge-id="${matchTarget.id}"]`);
            if (targetDom) {
                const newMeta = getMergeMetaByLevel(newLevel);
                targetDom.innerHTML = `<span class="alm-merge-emoji">${newMeta.icon}</span><span class="alm-merge-lvl-badge">Lv.${newLevel}</span>`;
                targetDom.classList.remove('merge-pop-in');
                void targetDom.offsetWidth;
                targetDom.classList.add('merge-pop-in');
            }

            const vitGain = getVitaminRewardForMerge(newLevel);
            s.vitamins = Number((s.vitamins + vitGain).toFixed(4));
            s.totalVitamins = Number((s.totalVitamins + vitGain).toFixed(4));

            const pop = document.createElement('div');
            pop.className = 'alm-merge-pop';
            pop.style.left = `${matchTarget.xPct}%`;
            pop.style.top = `${matchTarget.yPct}%`;
            pop.textContent = `+${formatVitaminValue(vitGain)} 💊`;
            zoneEl.appendChild(pop);
            setTimeout(() => {
                if (pop.parentNode) pop.parentNode.removeChild(pop);
            }, 700);

            updateMergeDynamicHud();
            persistAuraLarpState(false);
        }
    }

    function updateMergeDynamicHud() {
        const s = initAuraLarpMonsterState();
        const balEl = document.getElementById('alm-vitamin-balance');
        const totalEl = document.getElementById('alm-vitamin-total');
        const countEl = document.getElementById('alm-merge-active-count');

        if (balEl) balEl.textContent = formatVitaminValue(s.vitamins);
        if (totalEl) totalEl.textContent = formatVitaminValue(s.totalVitamins);
        if (countEl) countEl.textContent = `${activeMergeItems.length} / ${MAX_MERGE_ITEMS}`;

        const multBtn = document.getElementById('alm-merge-upg-mult-btn');
        if (multBtn) multBtn.disabled = !(canInteractWithRoom(70) && s.vitamins >= getVitaminMultUpgradeCost());

        const lv2Btn = document.getElementById('alm-merge-upg-lv2-btn');
        if (lv2Btn) {
            const isMax = (s.mergeLv2ChanceLvl || 0) >= MERGE_LV2_MAX_LVL;
            lv2Btn.disabled = isMax || !(canInteractWithRoom(70) && s.vitamins >= getMergeLv2UpgradeCost());
        }

        const larpBtn = document.getElementById('alm-merge-upg-larp-btn');
        if (larpBtn) larpBtn.disabled = !(canInteractWithRoom(70) && s.vitamins >= getMergeLarpUpgradeCost());
    }
    // ------------------------------------------
    // ЦИКЛ ОНОВЛЕННЯ ЛОГІКИ ТА АНІМАЦІЇ   
    // ------------------------------------------
    // ЦИКЛ ОНОВЛЕННЯ ЛОГІКИ ТА АНІМАЦІЇ
    // ------------------------------------------
    function tickAuraLarpLogic(dtSeconds) {
        const s = initAuraLarpMonsterState();
        if (dtSeconds <= 0) return;

        const now = getCurrentNowMs();

        // Перевірка завершення сніжної бурі (80 сходинка)
        let stormEndedJustNow = false;
        if (s.stormActiveEndMs && now >= s.stormActiveEndMs) {
            s.stormActiveEndMs = null;
            stormEndedJustNow = true;
            persistAuraLarpState(true);
        }

        // Перевірка завершення роботи прибиральника (110 сходинка)
        let cleanerEndedJustNow = false;
        if (s.cleanerActiveEndMs && now >= s.cleanerActiveEndMs) {
            s.cleanerActiveEndMs = null;
            cleanerEndedJustNow = true;
            persistAuraLarpState(true);
        }

        // Перевірка завершення дії телепортера та миттєвого переміщення (130 сходинка)
        let teleporterStateChanged = false;
        if (s.teleportActiveEndMs && now >= s.teleportActiveEndMs) {
            s.teleportActiveEndMs = null;
            teleporterStateChanged = true;
        }
        if (s.teleportingToStep && s.teleportArrivalEndMs && now >= s.teleportArrivalEndMs) {
            const destStep = s.teleportingToStep;
            s.teleportingToStep = null;
            s.teleportArrivalEndMs = null;
            s.currentStep = destStep;
            s.targetStep = destStep;
            s.moveProgressSec = 0;
            s.highestStep = Math.max(s.highestStep || 1, destStep);
            teleporterStateChanged = true;
        }
        if (teleporterStateChanged) {
            persistAuraLarpState(true);
            if (isAuraLarpModeActive) {
                renderAuraLarpMonsterUI(activeLarpSubTab === 'stairs');
            }
        }

        // Перевірка респавну моба на 50 сходинці (Квочка / Когут / Золотий Когут)
        if (s.chickenRespawnEndMs && now >= s.chickenRespawnEndMs) {
            s.chickenRespawnEndMs = null;
            s.room50MobType = rollNextRoom50MobType();
            const newMobCfg = getRoom50MobConfig(s.room50MobType);
            s.chickenHp = newMobCfg.maxHp;
            persistAuraLarpState(true);
            if (isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 50) {
                renderAuraLarpMonsterUI(false);
            }
        }

        // Перевірка респавну боса Орангутанга на 150 сходинці
        if (s.orangutanRespawnEndMs && now >= s.orangutanRespawnEndMs) {
            s.orangutanRespawnEndMs = null;
            s.orangutanHp = ORANGUTAN_MAX_HP;
            activeOrangutanButtons = [];
            orangutanBtnSpawnAccumSec = 0;
            persistAuraLarpState(true);
            if (isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 150) {
                renderAuraLarpMonsterUI(false);
            }
        }

        // Спавн кнопочок навколо боса Орангутанга кожні 2 сек на 150 сходинці
        if (s.maxUnlockedStep >= 150 && !s.orangutanRespawnEndMs && s.orangutanHp > 0) {
            if (isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 150 && canInteractWithRoom(150)) {
                orangutanBtnSpawnAccumSec += dtSeconds;
                if (orangutanBtnSpawnAccumSec >= ORANGUTAN_BTN_SPAWN_SEC) {
                    orangutanBtnSpawnAccumSec -= ORANGUTAN_BTN_SPAWN_SEC;
                    spawnOrangutanAttackButton();
                }
            }
        }

        // 1. Пасивний заробіток Ларпів
        const rate = getLarpPerSecond();
        if (rate > 0) {
            const earned = rate * dtSeconds;
            s.larp += earned;
            s.totalLarp += earned;
        }

        // 2. Плавне пересування персонажа по сходинках (з урахуванням бусту швидкості на 40 сходинці)
        let reachedNewStep = false;
        if (!s.teleportingToStep && s.currentStep !== s.targetStep) {
            const moveSpeed = getCharacterMoveSpeed();
            s.moveProgressSec += dtSeconds * moveSpeed;
            while (s.moveProgressSec >= 1.0 && s.currentStep !== s.targetStep) {
                s.moveProgressSec -= 1.0;
                if (s.targetStep > s.currentStep) {
                    s.currentStep += 1;
                } else {
                    s.currentStep -= 1;
                }
                s.highestStep = Math.max(s.highestStep || 1, s.currentStep);
                reachedNewStep = true;
            }
            if (s.currentStep === s.targetStep) {
                s.moveProgressSec = 0;
            }
        }

        // 3. Спавн сніжинок (якщо 20 сходинка вже розблокована)
        if (s.maxUnlockedStep >= 20) {
            const spawnInterval = getEffectiveSnowSpawnInterval();
            if (activeSnowflakes.length < MAX_SNOWFLAKES) {
                snowSpawnAccumSec += dtSeconds;
                let spawnedCount = 0;
                while (snowSpawnAccumSec >= spawnInterval && activeSnowflakes.length < MAX_SNOWFLAKES && spawnedCount < 10) {
                    snowSpawnAccumSec -= spawnInterval;
                    spawnSnowflake();
                    spawnedCount++;
                }
            } else {
                snowSpawnAccumSec = 0;
            }
        }

        // 4. Спавн сміття (якщо 30 сходинка вже розблокована)
        if (s.maxUnlockedStep >= 30) {
            const trashInterval = getTrashSpawnInterval();
            const cleanerOn = isCleanerActive();

            if (cleanerOn && activeTrashItems.length > 0) {
                collectAllActiveTrashByCleaner();
            }

            if (cleanerOn || activeTrashItems.length < MAX_TRASH_ITEMS) {
                trashSpawnAccumSec += dtSeconds;
                let spawnedTrash = 0;
                while (trashSpawnAccumSec >= trashInterval && (isCleanerActive() || activeTrashItems.length < MAX_TRASH_ITEMS) && spawnedTrash < 10) {
                    trashSpawnAccumSec -= trashInterval;
                    spawnTrashItem();
                    spawnedTrash++;
                }
            } else {
                trashSpawnAccumSec = 0;
            }
        }

        // 5. Спавн овочів для об'єднання (якщо 70 сходинка вже розблокована)
        if (s.maxUnlockedStep >= 70) {
            if (activeMergeItems.length < MAX_MERGE_ITEMS) {
                mergeSpawnAccumSec += dtSeconds;
                while (mergeSpawnAccumSec >= MERGE_SPAWN_SEC && activeMergeItems.length < MAX_MERGE_ITEMS) {
                    mergeSpawnAccumSec -= MERGE_SPAWN_SEC;
                    spawnMergeItem();
                }
            } else {
                mergeSpawnAccumSec = 0;
            }
        }

        // Нові кімнати 170–220: титули, крафт, магія, зілля, досягнення та риболовля.
        const advancedRoomNeedsRender = updateAdvancedRoomLogic(dtSeconds, now);

        // Оновлюємо глобальний час у збереженні
        if (isGlobalTimeVerified) {
            s.lastGlobalTime = Date.now() + globalTimeOffsetMs;
        }

        syncLarpLeaderboard(false);

        if (isAuraLarpModeActive) {
            if (advancedRoomNeedsRender || (reachedNewStep && activeLarpSubTab === 'room') || (stormEndedJustNow && activeLarpSubTab === 'room') || (cleanerEndedJustNow && activeLarpSubTab === 'room')) {
                renderAuraLarpMonsterUI(false);
            } else {
                updateAllDynamicElements(reachedNewStep, false);
            }
        } else {
            updateTopGameHeader();
        }
    }

    function updateTopGameHeader() {
        const s = initAuraLarpMonsterState();
        const topAuraEl = document.getElementById('aura-count');
        const topCpsEl = document.getElementById('cps-count');
        const topEnergyEl = document.getElementById('energy-count');
        const topEnergySubEl = document.getElementById('energy-timer-subtext');
        const auraBadge = document.querySelector('header .stat-badge.aura');
        const energyBadge = document.querySelector('header .stat-badge.energy');

        if (!topAuraEl || !topCpsEl || !topEnergyEl) return;

        isUpdatingHeaderInternally = true;
        try {
            if (isAuraLarpModeActive) {
                if (auraBadge && !auraBadge.classList.contains('alm-top-larp')) {
                    auraBadge.classList.add('alm-top-larp');
                }
                if (energyBadge && !energyBadge.classList.contains('alm-top-room')) {
                    energyBadge.classList.add('alm-top-room');
                }

                const nextLarpStr = formatLarpValue(s.larp);
                const nextCpsStr = formatLarpRate(getLarpPerSecond());

                const larpNode = topAuraEl.parentElement;
                if (larpNode && (!larpNode.dataset.almMode || lastHeaderSnapshot.active !== true)) {
                    larpNode.dataset.almMode = '1';
                    larpNode.innerHTML = `👾 <span id="aura-count">${nextLarpStr}</span>`;
                } else {
                    const freshAuraEl = document.getElementById('aura-count');
                    if (freshAuraEl && freshAuraEl.textContent !== nextLarpStr) {
                        freshAuraEl.textContent = nextLarpStr;
                    }
                }

                if (topCpsEl.textContent !== nextCpsStr) {
                    topCpsEl.textContent = nextCpsStr;
                }

                const roomCurr = getRoomCurrencyForStep(s.currentStep);
                const secondTopNode = topEnergyEl.parentElement;

                const nextRoomIcon = roomCurr ? roomCurr.icon : '🪜';
                const nextRoomVal = roomCurr ? roomCurr.value : `${s.currentStep} / ${MAX_STEP}`;
                const nextRoomColor = roomCurr ? roomCurr.color : '#38bdf8';
                const nextRoomSub = roomCurr
                    ? `${roomCurr.name} (${s.currentStep} сх.)`
                    : `Множник x${formatMultValue(getStairMultiplier())}`;

                if (
                    secondTopNode &&
                    (!secondTopNode.dataset.almMode ||
                        lastHeaderSnapshot.active !== true ||
                        lastHeaderSnapshot.roomIcon !== nextRoomIcon)
                ) {
                    secondTopNode.dataset.almMode = '1';
                    const colorAttr = roomCurr ? ` style="color:${nextRoomColor};"` : '';
                    secondTopNode.innerHTML = `${nextRoomIcon} <span id="energy-count"${colorAttr}>${nextRoomVal}</span>`;
                } else {
                    const freshEnergyEl = document.getElementById('energy-count');
                    if (freshEnergyEl) {
                        if (freshEnergyEl.textContent !== nextRoomVal) {
                            freshEnergyEl.textContent = nextRoomVal;
                        }
                        const desiredColor = roomCurr ? nextRoomColor : '';
                        if (freshEnergyEl.style.color !== desiredColor) {
                            freshEnergyEl.style.color = desiredColor;
                        }
                    }
                }

                if (topEnergySubEl) {
                    if (topEnergySubEl.style.color !== nextRoomColor) {
                        topEnergySubEl.style.color = nextRoomColor;
                    }
                    if (topEnergySubEl.textContent !== nextRoomSub) {
                        topEnergySubEl.textContent = nextRoomSub;
                    }
                }

                lastHeaderSnapshot = {
                    active: true,
                    larpVal: nextLarpStr,
                    cpsVal: nextCpsStr,
                    roomIcon: nextRoomIcon,
                    roomVal: nextRoomVal,
                    roomSub: nextRoomSub,
                    roomColor: nextRoomColor
                };
            } else {
                if (auraBadge) auraBadge.classList.remove('alm-top-larp');
                if (energyBadge) energyBadge.classList.remove('alm-top-room');

                const root = getRootState();
                const larpNode = topAuraEl.parentElement;
                if (larpNode && larpNode.dataset.almMode) {
                    delete larpNode.dataset.almMode;
                    const auraText = typeof window.formatNum === 'function' ? window.formatNum(root.aura || 0) : '0';
                    larpNode.innerHTML = `✨ <span id="aura-count">${auraText}</span>`;
                } else if (typeof window.formatNum === 'function') {
                    const auraText = window.formatNum(root.aura || 0);
                    if (topAuraEl.textContent !== auraText) topAuraEl.textContent = auraText;
                }

                if (typeof window.getTotalCps === 'function' && typeof window.formatNum === 'function') {
                    const cpsText = window.formatNum(window.getTotalCps());
                    if (topCpsEl.textContent !== cpsText) topCpsEl.textContent = cpsText;
                }

                const secondTopNode = topEnergyEl.parentElement;
                if (secondTopNode && secondTopNode.dataset.almMode) {
                    delete secondTopNode.dataset.almMode;
                    secondTopNode.innerHTML = `⚡ <span id="energy-count">${Math.floor(root.energy || 0)}</span>`;
                } else {
                    const enText = String(Math.floor(root.energy || 0));
                    if (topEnergyEl.textContent !== enText) topEnergyEl.textContent = enText;
                }

                if (topEnergySubEl && lastHeaderSnapshot.active !== false) {
                    topEnergySubEl.style.color = '#3498db';
                    topEnergySubEl.textContent = 'відновл. 30хв';
                }

                lastHeaderSnapshot.active = false;
            }
        } finally {
            isUpdatingHeaderInternally = false;
        }
    }

    function startHeaderAntiJitterObserver() {
        if (headerObserver) return;
        const headerEl = document.querySelector('header');
        if (!headerEl || typeof MutationObserver === 'undefined') return;

        headerObserver = new MutationObserver(function () {
            if (!isAuraLarpModeActive || isUpdatingHeaderInternally) return;
            updateTopGameHeader();
        });

        headerObserver.observe(headerEl, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    function stopHeaderAntiJitterObserver() {
        if (headerObserver) {
            headerObserver.disconnect();
            headerObserver = null;
        }
    }

    function updateAllDynamicElements(stepChanged, shouldAutoCenter) {
        const s = initAuraLarpMonsterState();

        updateTopGameHeader();

        const larpBalEl = document.getElementById('alm-larp-balance');
        const larpRateEl = document.getElementById('alm-larp-rate');
        const stepBadgeEl = document.getElementById('alm-current-step-badge');

        if (larpBalEl) larpBalEl.textContent = formatLarpValue(s.larp);
        if (larpRateEl) larpRateEl.textContent = `${formatLarpRate(getLarpPerSecond())} ларп/сек`;
        if (stepBadgeEl) stepBadgeEl.textContent = `${s.currentStep} / ${MAX_STEP}`;

        const nextStep = s.maxUnlockedStep + 1;
        const unlockBtn = document.getElementById('alm-unlock-next-btn');
        if (unlockBtn && nextStep <= MAX_STEP) {
            const nextCfg = STAIRS_CONFIG[nextStep - 1];
            unlockBtn.disabled = s.larp < nextCfg.cost;
        }

        if (activeLarpSubTab === 'room') {
            if ([170, 180, 190, 200, 210, 220, 230, 240, 250, 260].includes(activeRoomStep)) {
                updateAdvancedRoomDynamicHud();
            } else if (activeRoomStep === 10) {
                const roomBuyBtn = document.getElementById('alm-room-buy-btn');
                if (roomBuyBtn) {
                    const canBuy = canInteractWithRoom(10) && s.larp >= getRoomUpgradeCost();
                    roomBuyBtn.disabled = !canBuy;
                }
            } else if (activeRoomStep === 20) {
                updateSnowDynamicHud();
                updateStormDynamicHud();
            } else if (activeRoomStep === 30) {
                updateTrashDynamicHud();
                updateCleanerDynamicHud();
            } else if (activeRoomStep === 40) {
                const speedBtn = document.getElementById('alm-speed-upg-btn');
                if (speedBtn) {
                    speedBtn.disabled = !(canInteractWithRoom(40) && s.larp >= getSpeedUpgradeCost());
                }
                const offlineBtn = document.getElementById('alm-offline-upg-btn');
                if (offlineBtn) {
                    const isMax = (s.offlineLarpLvl || 0) >= OFFLINE_UPG_MAX_LVL;
                    offlineBtn.disabled = isMax || !(canInteractWithRoom(40) && s.larp >= getOfflineUpgradeCost());
                }
            } else if (activeRoomStep === 50) {
                updateChickenDynamicHud();
                const fMultBtn = document.getElementById('alm-feather-upg-mult-btn');
                if (fMultBtn) fMultBtn.disabled = !(canInteractWithRoom(50) && s.feathers >= getFeatherMultUpgradeCost());
                const fLarpBtn = document.getElementById('alm-feather-upg-larp-btn');
                if (fLarpBtn) fLarpBtn.disabled = !(canInteractWithRoom(50) && s.feathers >= getFeatherLarpUpgradeCost());
            } else if (activeRoomStep === 60) {
                const gsBtn = document.getElementById('alm-goldsnow-upg-btn');
                if (gsBtn) gsBtn.disabled = ((s.goldSnowLvl || 0) >= GOLD_SNOW_MAX_LVL) || !(canInteractWithRoom(60) && s.larp >= getGoldSnowUpgradeCost());
                const esBtn = document.getElementById('alm-emsnow-upg-btn');
                if (esBtn) esBtn.disabled = ((s.emeraldSnowLvl || 0) >= EMERALD_SNOW_MAX_LVL) || !(canInteractWithRoom(60) && s.larp >= getEmeraldSnowUpgradeCost());
                const gtBtn = document.getElementById('alm-goldtrash-upg-btn');
                if (gtBtn) gtBtn.disabled = ((s.goldTrashLvl || 0) >= GOLD_TRASH_MAX_LVL) || !(canInteractWithRoom(60) && s.larp >= getGoldTrashUpgradeCost());
                const etBtn = document.getElementById('alm-emtrash-upg-btn');
                if (etBtn) etBtn.disabled = ((s.emeraldTrashLvl || 0) >= EMERALD_TRASH_MAX_LVL) || !(canInteractWithRoom(60) && s.larp >= getEmeraldTrashUpgradeCost());
            } else if (activeRoomStep === 70) {
                updateMergeDynamicHud();
            } else if (activeRoomStep === 80) {
                updateStormDynamicHud();
                const sdBtn = document.getElementById('alm-storm-dur-btn');
                if (sdBtn) sdBtn.disabled = !(canInteractWithRoom(80) && s.larp >= getStormDurationUpgradeCost());
                const scBtn = document.getElementById('alm-storm-cd-btn');
                if (scBtn) scBtn.disabled = ((s.stormCooldownLvl || 0) >= STORM_COOLDOWN_MAX_LVL) || !(canInteractWithRoom(80) && s.larp >= getStormCooldownUpgradeCost());
                const ssBtn = document.getElementById('alm-storm-spd-btn');
                if (ssBtn) ssBtn.disabled = ((s.stormSpeedLvl || 0) >= STORM_SPAWN_MAX_LVL) || !(canInteractWithRoom(80) && s.larp >= getStormSpeedUpgradeCost());
            } else if (activeRoomStep === 90) {
                const mdBtn = document.getElementById('alm-mob-dmg-btn');
                if (mdBtn) mdBtn.disabled = ((s.mobDamageLvl || 0) >= MOB_DMG_MAX_LVL) || !(canInteractWithRoom(90) && s.larp >= getMobDamageUpgradeCost());
                const mrBtn = document.getElementById('alm-mob-respawn-btn');
                if (mrBtn) mrBtn.disabled = ((s.mobRespawnLvl || 0) >= MOB_SPAWN_MAX_LVL) || !(canInteractWithRoom(90) && s.larp >= getMobRespawnUpgradeCost());
            } else if (activeRoomStep === 110) {
                updateCleanerDynamicHud();
                const cdBtn = document.getElementById('alm-cleaner-dur-btn');
                if (cdBtn) cdBtn.disabled = !(canInteractWithRoom(110) && s.larp >= getCleanerDurationUpgradeCost());
            } else if (activeRoomStep === 120) {
                updateDrillDynamicHud();
                const smBtn = document.getElementById('alm-stone-upg-mult-btn');
                if (smBtn) smBtn.disabled = !(canInteractWithRoom(120) && s.stone >= getStoneMultUpgradeCost());
                const slBtn = document.getElementById('alm-stone-upg-larp-btn');
                if (slBtn) slBtn.disabled = !(canInteractWithRoom(120) && s.stone >= getStoneLarpUpgradeCost());
                const d1CdBtn = document.getElementById('alm-drill1-cd-btn');
                if (d1CdBtn) d1CdBtn.disabled = ((s.drill1CdLvl || 0) >= DRILL1_CD_MAX_LVL) || !(canInteractWithRoom(120) && s.larp >= getDrill1CdUpgradeCost());
                const d2CdBtn = document.getElementById('alm-drill2-cd-btn');
                if (d2CdBtn) d2CdBtn.disabled = (!s.drill2Unlocked || (s.drill2CdLvl || 0) >= DRILL2_CD_MAX_LVL) || !(canInteractWithRoom(120) && s.larp >= getDrill2CdUpgradeCost());
                const d3CdBtn = document.getElementById('alm-drill3-cd-btn');
                if (d3CdBtn) d3CdBtn.disabled = (!s.ownedCrafts || !s.ownedCrafts.drillInstallation || (s.drill3CdLvl || 0) >= DRILL34_CD_MAX_LVL) || !(canInteractWithRoom(120) && s.larp >= getDrill3CdUpgradeCost());
                const d4CdBtn = document.getElementById('alm-drill4-cd-btn');
                if (d4CdBtn) d4CdBtn.disabled = (!s.ownedCrafts || !s.ownedCrafts.giantDeepDrill || (s.drill4CdLvl || 0) >= DRILL34_CD_MAX_LVL) || !(canInteractWithRoom(120) && s.larp >= getDrill4CdUpgradeCost());
            } else if (activeRoomStep === 130) {
                updateTeleporterDynamicHud();
                const tdBtn = document.getElementById('alm-tp-dur-btn');
                if (tdBtn) tdBtn.disabled = !(canInteractWithRoom(130) && s.larp >= getTeleportDurationUpgradeCost());
                const tcBtn = document.getElementById('alm-tp-cd-btn');
                if (tcBtn) tcBtn.disabled = ((s.teleportCooldownLvl || 0) >= TELEPORT_COOLDOWN_MAX_LVL) || !(canInteractWithRoom(130) && s.larp >= getTeleportCooldownUpgradeCost());
                const ttBtn = document.getElementById('alm-tp-travel-btn');
                if (ttBtn) ttBtn.disabled = ((s.teleportTravelLvl || 0) >= TELEPORT_TRAVEL_MAX_LVL) || !(canInteractWithRoom(130) && s.larp >= getTeleportTravelUpgradeCost());
            } else if (activeRoomStep === 140) {
                const fBal = document.getElementById('alm-firesnow-balance');
                const fTot = document.getElementById('alm-firesnow-total');
                const sBal = document.getElementById('alm-firesnow-snow-available');
                if (fBal) fBal.textContent = formatFireSnowValue(s.fireSnow);
                if (fTot) fTot.textContent = formatFireSnowValue(s.totalFireSnow);
                if (sBal) sBal.textContent = formatSnowValue(s.snow);

                const preview = getSnowExchangePreview();
                const exBtn = document.getElementById('alm-firesnow-exchange-btn');
                if (exBtn) {
                    exBtn.disabled = !(canInteractWithRoom(140) && preview.snowToSpend > 0 && preview.gainedFireSnow > 0);
                    const gainStr = preview.gainedFireSnow >= 1 ? formatMultValue(preview.gainedFireSnow) : preview.gainedFireSnow.toFixed(2);
                    exBtn.textContent = `🔥 Обміняти 10% (-${formatSnowValue(preview.snowToSpend)} ❄️) → +${gainStr} 🔥❄️`;
                }

                const fmBtn = document.getElementById('alm-firesnow-upg-mult-btn');
                if (fmBtn) fmBtn.disabled = !(canInteractWithRoom(140) && s.fireSnow >= getFireSnowMultUpgradeCost());
                const fsBtn = document.getElementById('alm-firesnow-upg-snow-btn');
                if (fsBtn) fsBtn.disabled = !(canInteractWithRoom(140) && s.fireSnow >= getFireSnowSnowBoostUpgradeCost());
                const flBtn = document.getElementById('alm-firesnow-upg-larp-btn');
                if (flBtn) flBtn.disabled = !(canInteractWithRoom(140) && s.fireSnow >= getFireSnowLarpUpgradeCost());
            } else if (activeRoomStep === 150) {
                updateOrangutanDynamicHud();
                const omBtn = document.getElementById('alm-orangutan-upg-mult-btn');
                if (omBtn) omBtn.disabled = !(canInteractWithRoom(150) && s.orangutanHeads >= getOrangutanHeadMultUpgradeCost());
                const obBtn = document.getElementById('alm-orangutan-upg-bomb-btn');
                if (obBtn) {
                    const isMax = (s.orangutanBombCostLvl || 0) >= ORANGUTAN_BOMB_MAX_LVL;
                    obBtn.disabled = isMax || !(canInteractWithRoom(150) && s.orangutanHeads >= getOrangutanBombCostUpgradeCost());
                }
                const olBtn = document.getElementById('alm-orangutan-upg-larp-btn');
                if (olBtn) olBtn.disabled = !(canInteractWithRoom(150) && s.orangutanHeads >= getOrangutanLarpUpgradeCost());
            } else if (activeRoomStep === 160) {
                const rcBtn = document.getElementById('alm-rooster-chance-btn');
                if (rcBtn) {
                    const isMax = (s.roosterChanceLvl || 0) >= ROOSTER_CHANCE_MAX_LVL;
                    rcBtn.disabled = isMax || !(canInteractWithRoom(160) && s.larp >= getRoosterChanceUpgradeCost());
                }
                const grcBtn = document.getElementById('alm-golden-rooster-chance-btn');
                if (grcBtn) {
                    const isMax = (s.goldenRoosterChanceLvl || 0) >= GOLDEN_ROOSTER_CHANCE_MAX_LVL;
                    const hasKills = (s.roostersKilled || 0) >= GOLDEN_ROOSTER_REQUIRED_KILLS;
                    grcBtn.disabled = isMax || !hasKills || !(canInteractWithRoom(160) && s.larp >= getGoldenRoosterChanceUpgradeCost());
                }
            }
        }

        if (activeLarpSubTab === 'stairs') {
            updateTeleporterDynamicHud();

            const charEl = document.getElementById('alm-character');
            if (charEl) {
                const visPos = getVisualStepPosition();
                const bottomPx = (visPos - 1) * ROW_HEIGHT + 12;
                charEl.style.bottom = `${bottomPx}px`;
                charEl.style.left = getStepCenterCss(visPos);

                const statusEl = charEl.querySelector('.alm-char-status');
                const moveSpeed = getCharacterMoveSpeed();
                if (s.teleportingToStep && s.teleportArrivalEndMs && getCurrentNowMs() < s.teleportArrivalEndMs) {
                    const arrLeft = Math.max(0.1, (s.teleportArrivalEndMs - getCurrentNowMs()) / 1000);
                    charEl.classList.add('is-moving');
                    if (statusEl) {
                        statusEl.textContent = `🌀 → ${s.teleportingToStep} (${arrLeft.toFixed(1)}с)`;
                    }
                } else if (s.currentStep !== s.targetStep) {
                    charEl.classList.add('is-moving');
                    const remSteps = Math.abs(s.targetStep - s.currentStep) - s.moveProgressSec;
                    const remSec = Math.max(0.1, remSteps / moveSpeed);
                    if (statusEl) {
                        statusEl.textContent = `→ ${s.targetStep} (${formatArrivalSeconds(remSec)})`;
                    }
                } else {
                    charEl.classList.remove('is-moving');
                    if (statusEl) {
                        statusEl.textContent = `${s.currentStep} сх.`;
                    }
                }
            }

            if (stepChanged) {
                document.querySelectorAll('.alm-stair-row').forEach(row => {
                    const st = Number(row.dataset.step);
                    row.classList.toggle('current-step', st === s.currentStep);
                    row.classList.toggle('target-step', st === s.targetStep && s.targetStep !== s.currentStep);
                });
            }

            if (shouldAutoCenter) {
                scrollToCharacterStep(false);
            }
        }
    }

    function startVisualAnimationLoop() {
        if (rafId) cancelAnimationFrame(rafId);

        function loop() {
            if (!isAuraLarpModeActive) {
                rafId = null;
                return;
            }
            if (activeLarpSubTab === 'stairs') {
                const s = initAuraLarpMonsterState();
                const charEl = document.getElementById('alm-character');
                if (charEl && s.currentStep !== s.targetStep) {
                    const visPos = getVisualStepPosition();
                    const bottomPx = (visPos - 1) * ROW_HEIGHT + 12;
                    charEl.style.bottom = `${bottomPx}px`;
                    charEl.style.left = getStepCenterCss(visPos);
                }
            }
            rafId = requestAnimationFrame(loop);
        }

        rafId = requestAnimationFrame(loop);
    }

    function scrollToCharacterStep(instant) {
        const viewport = document.getElementById('alm-stairs-viewport');
        if (!viewport) return;

        const visPos = getVisualStepPosition();
        const totalHeight = MAX_STEP * ROW_HEIGHT + 28;
        const charBottom = (visPos - 1) * ROW_HEIGHT + 12;
        const charTopFromTop = totalHeight - charBottom - 36;
        const targetScrollTop = Math.max(0, charTopFromTop - viewport.clientHeight * 0.55);

        if (instant) {
            viewport.scrollTop = targetScrollTop;
        } else {
            viewport.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
        }
    }

    function canInteractWithRoom(roomStep) {
        const s = initAuraLarpMonsterState();
        return s.maxUnlockedStep >= roomStep && s.currentStep === roomStep && s.targetStep === roomStep;
    }

    // ------------------------------------------
    // РЕНДЕР ІНТЕРФЕЙСУ
    // ------------------------------------------
    function renderStairsTabHtml() {
        const s = initAuraLarpMonsterState();
        const totalTrackHeight = MAX_STEP * ROW_HEIGHT + 28;
        const visPos = getVisualStepPosition();
        const initialBottom = (visPos - 1) * ROW_HEIGHT + 12;
        const initialLeft = getStepCenterCss(visPos);
        const moveSpeed = getCharacterMoveSpeed();
        const tpActive = isTeleporterActive();

        const nextStep = s.maxUnlockedStep + 1;
        const nextCfg = nextStep <= MAX_STEP ? STAIRS_CONFIG[nextStep - 1] : null;
        const canBuyNext = nextCfg ? s.larp >= nextCfg.cost : false;

        let rowsHtml = '';
        for (let i = 0; i < STAIRS_CONFIG.length; i++) {
            const item = STAIRS_CONFIG[i];
            const isUnlocked = item.step <= s.maxUnlockedStep;
            const isNextToBuy = item.step === nextStep;
            const isCurrent = item.step === s.currentStep;
            const isTarget = item.step === s.targetStep && s.targetStep !== s.currentStep;
            const hasRoom = ROOM_STEPS.includes(item.step);
            const bottomPos = (item.step - 1) * ROW_HEIGHT + 8;
            const leftBarCss = getStepLeftCss(item.step);

            let rowClass = 'alm-stair-row';
            if (isUnlocked) rowClass += ' unlocked';
            else if (isNextToBuy) rowClass += ' next-unlock';
            else rowClass += ' locked';

            if (isCurrent) rowClass += ' current-step';
            if (isTarget) rowClass += ' target-step';

            let rightInfoHtml = '';
            if (hasRoom) {
                const roomIcons = {
                    10: '🚪 Кімната',
                    20: '❄️ Кімната',
                    30: '🗑️ Кімната',
                    40: '⚡ Кімната',
                    50: '🐔 Кімната',
                    60: '💎 Кімната',
                    70: '🥗 Кімната',
                    80: '🌨️ Кімната',
                    90: '⚔️ Кімната',
                    110: '🧹 Кімната',
                    120: '⛏️ Кімната',
                    130: '🌀 Кімната',
                    140: '🔥❄️ Кімната',
                    150: '🦧 Бос',
                    160: '🐓 Кімната',
                    170: '🎖️ Титули',
                    180: '♻️ Переробка',
                    190: '✨ Магія',
                    200: '🧪 Зілля',
                    210: '🏆 Досягнення',
                    220: '🎣 Риболовля'
                };
                const tpChipHtml = (isUnlocked && tpActive && item.step !== s.currentStep)
                    ? `<button class="alm-room-chip-btn" style="background:rgba(168,85,247,0.28);border-color:#c084fc;color:#f3e8ff;margin-right:4px;" onclick="event.stopPropagation(); window.teleportAuraLarpToStep(${item.step})" title="Миттєво телепортуватись (${getTeleportTravelSeconds()} сек)">🌀 ТП</button>`
                    : '';

                rightInfoHtml += `${tpChipHtml}<button class="alm-room-chip-btn ${isUnlocked ? '' : 'locked'}" onclick="event.stopPropagation(); window.openAuraLarpRoomAtStep(${item.step})">${roomIcons[item.step] || '🚪 Кімната'}</button>`;
            }

            if (!isUnlocked) {
                rightInfoHtml += `<span class="alm-step-cost-tag">${isNextToBuy ? '🔓' : '🔒'} ${formatLarpValue(item.cost)}</span>`;
            }

            rowsHtml += `
                <div class="${rowClass}" data-step="${item.step}" style="bottom: ${bottomPos}px;" onclick="window.moveAuraLarpToStep(${item.step})">
                    <div class="alm-step-bar" style="left: ${leftBarCss}; width: ${STEP_BAR_PX}px;"></div>
                    <div class="alm-step-center-info">
                        <span class="alm-step-num">${item.step}</span>
                        <span class="alm-step-mult">x${formatMultValue(item.mult)}</span>
                    </div>
                    <div class="alm-step-right-slot">${rightInfoHtml}</div>
                </div>
            `;
        }

        const isMoving = s.currentStep !== s.targetStep;
        const remSteps = Math.abs(s.targetStep - s.currentStep) - s.moveProgressSec;
        const remSec = Math.max(0.1, remSteps / moveSpeed);
        const charStatus = isMoving
            ? `→ ${s.targetStep} (${formatArrivalSeconds(remSec)})`
            : `${s.currentStep} сх.`;

        const topActionHtml = nextCfg
            ? `<button id="alm-unlock-next-btn" class="alm-unlock-step-btn" onclick="window.unlockNextAuraLarpStep()" ${canBuyNext ? '' : 'disabled'}>
                   ⬆️ Відкрити ${nextStep} сходинку (${formatLarpValue(nextCfg.cost)} ларп)
               </button>`
            : `<span style="color:#4ade80;font-weight:800;font-size:0.85rem;">🏆 Усі 220 сходинок відкрито!</span>`;

        return `
            <div id="alm-stairs-teleport-banner" class="alm-offline-banner" style="display:none;margin-bottom:8px;border-color:rgba(192,132,252,0.7);background:rgba(88,28,135,0.45);color:#f3e8ff;"></div>
            <div class="alm-stairs-header-bar">
                <span class="alm-stairs-caption">Клікніть по відкритій сходинці, щоб йти</span>
                ${topActionHtml}
            </div>
            <div id="alm-stairs-viewport" class="alm-stairs-viewport">
                <div class="alm-stairs-track" style="height: ${totalTrackHeight}px;">
                    ${rowsHtml}
                    <div id="alm-character" class="alm-character ${isMoving ? 'is-moving' : ''}" style="bottom: ${initialBottom}px; left: ${initialLeft};">
                        <div class="alm-char-status">${charStatus}</div>
                        <div class="alm-char-avatar">👾</div>
                    </div>
                </div>
            </div>
        `;
    }


    function isAdvancedRoomLive(roomStep) {
        return isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === roomStep && canInteractWithRoom(roomStep);
    }

    // Автовідкривання залежить від фактичної сходинки персонажа, а не від відкритої вкладки.
    // Поки персонаж фізично на 170-й сходинці, титули продовжують відкриватися.
    function isPlayerOnTitleStair() {
        const s = initAuraLarpMonsterState();
        return s.maxUnlockedStep >= 170 && s.currentStep === 170;
    }

    function renderAdvancedRoomLeaderboard(listId, fieldName, localValue, formatValue) {
        const listEl = document.getElementById(listId);
        if (!listEl) return;
        const root = getRootState();
        const myId = root.playerId || 'local_player';
        const myName = root.nickname || 'Ви';
        const excluded = isLartsuNickname(myName);
        const isBestTitleBoard = fieldName === 'bestTitleMult';
        const localBestTitle = isBestTitleBoard ? getBestOwnedTitle() : null;
        const myEntry = {
            id: myId,
            name: myName,
            val: Number(localValue) || 0,
            titleName: localBestTitle ? localBestTitle.name : null,
            titleIcon: localBestTitle ? localBestTitle.icon : null,
            isPlayer: true
        };
        const draw = rows => {
            const target = document.getElementById(listId);
            if (!target) return;
            rows = rows.filter(row => !isLartsuNickname(row.name)).sort((a, b) => b.val - a.val).slice(0, 30);
            target.innerHTML = rows.length ? rows.map((row, idx) => {
                const rank = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
                let valueLabel = formatValue(row.val);
                if (isBestTitleBoard) {
                    const matchedTitle = TITLE_CONFIG.find(title => Math.abs(Number(title.mult) - Number(row.val)) < 1e-9);
                    const titleName = row.titleName || (matchedTitle ? matchedTitle.name : null);
                    const titleIcon = row.titleIcon || (matchedTitle ? matchedTitle.icon : '🎖️');
                    valueLabel = row.val > 0 && titleName ? `${titleIcon} ${titleName}` : '—';
                }
                return `<div class="alm-snow-lb-row ${row.isPlayer ? 'is-player' : ''}"><span class="alm-snow-lb-rank">${rank}</span><span class="alm-snow-lb-name">${row.name}${row.isPlayer ? ' (Ви)' : ''}</span><span class="alm-snow-lb-val">${valueLabel}</span></div>`;
            }).join('') : `<div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:10px;">Немає даних</div>`;
        };
        if (typeof dbAvailable === 'undefined' || !dbAvailable || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
            draw(excluded ? [] : [myEntry]);
            return;
        }
        firebase.database().ref('leaderboard_aura_larp').once('value', snapshot => {
            const data = snapshot.val() || {};
            const rows = Object.keys(data).map(id => ({
                id,
                name: data[id].name || 'Гравець',
                val: Number(data[id][fieldName]) || 0,
                titleName: data[id].bestTitleName || null,
                titleIcon: data[id].bestTitleIcon || null,
                isPlayer: id === myId
            }));
            if (!excluded && !rows.some(row => row.id === myId)) rows.push(myEntry);
            draw(excluded ? rows.filter(row => row.id !== myId) : rows);
        }, () => draw(excluded ? [] : [myEntry]));
    }

    function renderRarestFishLeaderboard() {
        const listEl = document.getElementById('alm-fish-rare-lb-list');
        if (!listEl) return;

        const root = getRootState();
        const s = initAuraLarpMonsterState();
        const myId = root.playerId || 'local_player';
        const myName = root.nickname || 'Ви';
        const excluded = isLartsuNickname(myName);
        const myRarestFish = getRarestCaughtFish(s);
        const myEntry = myRarestFish ? {
            id: myId,
            name: myName,
            fishName: myRarestFish.name,
            fishIcon: myRarestFish.icon,
            chance: Number(myRarestFish.chance),
            isPlayer: true
        } : null;

        const draw = rows => {
            const target = document.getElementById('alm-fish-rare-lb-list');
            if (!target) return;
            const sorted = rows
                .filter(row => row && row.fishName && Number.isFinite(Number(row.chance)) && Number(row.chance) > 0)
                .filter(row => !isLartsuNickname(row.name))
                .sort((a, b) => Number(a.chance) - Number(b.chance) || String(a.name || '').localeCompare(String(b.name || ''), 'uk'))
                .slice(0, 30);

            target.innerHTML = sorted.length ? sorted.map((row, idx) => {
                const rank = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
                const fishLabel = `${row.fishIcon || '🐟'} ${row.fishName}`;
                const rarityLabel = `Шанс: ${Number(row.chance).toLocaleString('uk-UA', { maximumFractionDigits: 4 })}%`;
                return `<div class="alm-snow-lb-row ${row.isPlayer ? 'is-player' : ''}"><span class="alm-snow-lb-rank">${rank}</span><span class="alm-snow-lb-name">${row.name || 'Гравець'}${row.isPlayer ? ' (Ви)' : ''}</span><span class="alm-snow-lb-val" title="${rarityLabel}">${fishLabel}</span></div>`;
            }).join('') : `<div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:10px;">Поки ніхто не спіймав рибу.</div>`;
        };

        if (typeof dbAvailable === 'undefined' || !dbAvailable || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
            draw(excluded || !myEntry ? [] : [myEntry]);
            return;
        }

        firebase.database().ref('leaderboard_aura_larp').once('value', snapshot => {
            const data = snapshot.val() || {};
            const rows = Object.keys(data).map(id => ({
                id,
                name: data[id].name || 'Гравець',
                fishName: data[id].rarestFishName || '',
                fishIcon: data[id].rarestFishIcon || '🐟',
                chance: Number(data[id].rarestFishChance),
                isPlayer: id === myId
            })).filter(row => row.id !== myId);
            // Використовуємо найсвіжіший локальний результат для поточного гравця.
            if (!excluded && myEntry) rows.push(myEntry);
            draw(rows);
        }, () => draw(excluded || !myEntry ? [] : [myEntry]));
    }

    function renderAdvancedRoomHtml(step, selectorHtml, accessBannerHtml) {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        const canAct = canInteractWithRoom(step);
        const owned = s.ownedCrafts || {};

        if (step === 170) {
            const bestMult = getBestOwnedTitleMultiplier();
            const activeTitle = TITLE_CONFIG.find(t => t.id === s.activeTitleId);
            const titleCards = TITLE_CONFIG_BY_CHANCE.map(title => {
                const count = s.titleCounts[title.id] || 0;
                const isActive = s.activeTitleId === title.id;
                return `<div class="alm-advanced-title-slot ${count > 0 ? 'owned' : 'unowned'} ${isActive ? 'selected' : ''}"><span class="alm-advanced-slot-icon">${title.icon}</span><span class="alm-advanced-slot-name">${title.name}</span><span class="alm-advanced-slot-info">${count > 0 ? `Кількість: ${formatWholeNumber(count)}` : 'Не отримано'}</span><span class="alm-advanced-slot-mult">x${title.mult.toFixed(2)}</span>${isActive ? '<span class="alm-advanced-selected">АВТОЕКІПІРОВАНО</span>' : ''}</div>`;
            }).join('');
            const sortedTitleDropTable = getTitleDropTable().sort((a, b) => b.chance - a.chance);
            const discoveredTitleTypes = TITLE_CONFIG.filter(t => Number(s.titleCounts[t.id] || 0) > 0).length;
            const chances = sortedTitleDropTable.map(t => {
                return `<div class="alm-advanced-chance-row"><span>${t.icon} ${t.name}</span><b>${formatTitleChanceDisplay(t.baseChance)} (${formatTitleChanceDisplay(t.chance)})</b><span>x${t.mult.toFixed(2)}</span></div>`;
            }).join('');
            const duration = getTitleOpeningDuration();
            const opening = (s.titleOpenRemainingSec || 0) > 0;
            const pendingTitle = opening ? getPendingTitle(s) : null;
            const progress = opening ? Math.max(0, Math.min(100, (1 - s.titleOpenRemainingSec / duration) * 100)) : 0;
            return `${selectorHtml}${accessBannerHtml}
                <div class="alm-advanced-room-head"><div class="alm-section-heading">🎖️ Кімната 170 — Зала титулів</div><div class="alm-advanced-room-description">Відкривайте титули за 80B ларпів. Автоматично екіпірується найкращий отриманий титул; дублікати додаються до кількості в тому самому слоті.</div></div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">🎖️ Відкрито титулів <b id="alm-title-total">${formatWholeNumber(s.titleOpenedTotal || 0)}</b></div><div class="alm-advanced-stat">👑 Найкращий титул <b id="alm-title-best">${bestMult ? `x${bestMult.toFixed(2)}` : '—'}</b></div><div class="alm-advanced-stat">✨ Активний <b id="alm-title-active">${activeTitle ? `x${activeTitle.mult.toFixed(2)}` : 'Немає'}</b></div></div>
                <div class="alm-advanced-card ${canAct ? '' : 'dimmed'}"><div id="alm-title-open-stage" class="alm-title-open-stage"><div id="alm-title-open-icon" class="alm-title-open-icon ${opening ? 'rolling' : ''}">${opening ? (pendingTitle ? pendingTitle.icon : '🎴') : (activeTitle ? activeTitle.icon : '🎁')}</div><div id="alm-title-open-status" class="alm-advanced-muted">${opening ? `Відкривається: ${pendingTitle ? pendingTitle.name : 'титул'}…` : (s.lastOpenedTitleId ? `✅ Отримано: ${TITLE_CONFIG.find(t => t.id === s.lastOpenedTitleId)?.name || 'титул'}!` : (s.titleAutoOpen ? 'Автоматичне відкривання активне' : 'Готово до відкривання'))}</div><div class="alm-advanced-progress"><div id="alm-title-open-progress" style="width:${progress}%"></div></div><div class="alm-advanced-muted">Час відкривання: <b id="alm-title-open-time">${duration.toFixed(1)} сек</b> • Ціна: <b>80B ларпів</b></div></div>
                    <div class="alm-advanced-button-row"><button id="alm-title-open-one" class="alm-advanced-primary" onclick="window.openAuraLarpTitleOnce()" ${canAct && !opening && s.larp >= TITLE_OPEN_COST ? '' : 'disabled'}>🎁 Відкрити 1</button><button id="alm-title-auto" class="alm-advanced-secondary" onclick="window.toggleAuraLarpTitleAuto()" ${canAct && (s.titleAutoOpen || s.larp >= TITLE_OPEN_COST) ? '' : 'disabled'}>${s.titleAutoOpen ? '⏹ Зупинити авто' : '🔁 Авто'}</button></div>
                </div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">⚙️ Прискорення відкривання</div><div class="alm-advanced-inline-row"><div><b>Рівень ${s.titleUpgradeLvl || 0}/${TITLE_UPGRADE_MAX_LVL}</b><div class="alm-advanced-muted">−0.1 сек за рівень • зараз ${duration.toFixed(1)} сек</div><div class="alm-advanced-muted">Наступна ціна: ${s.titleUpgradeLvl >= TITLE_UPGRADE_MAX_LVL ? 'МАКС' : `${formatLarpValue(getTitleUpgradeCost())} ларп`}</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpTitleSpeed()" ${canAct && s.titleUpgradeLvl < TITLE_UPGRADE_MAX_LVL && s.larp >= getTitleUpgradeCost() ? '' : 'disabled'}>${s.titleUpgradeLvl >= TITLE_UPGRADE_MAX_LVL ? 'МАКС' : 'Покращити'}</button></div></div>
                <div class="alm-advanced-card"><div class="alm-advanced-inline-row"><div class="alm-side-panel-title">🎒 Інвентар титулів</div><button class="alm-advanced-secondary" onclick="window.toggleAuraLarpTitleInventory()">${titleInventoryVisible ? 'Приховати' : 'Відкрити інвентар'}</button></div>${titleInventoryVisible ? `<div class="alm-advanced-title-grid">${titleCards}</div>` : `<div class="alm-advanced-muted">Усього різновидів: ${TITLE_CONFIG.filter(t => (s.titleCounts[t.id] || 0) > 0).length}/${TITLE_CONFIG.length} • Найкращий множник: ${bestMult ? `x${bestMult.toFixed(2)}` : '—'}</div>`}</div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🎲 Шанси випадіння титулів</div><div class="alm-advanced-muted">Початковий шанс (поточний шанс). Знайдено типів: <b>${discoveredTitleTypes}/${TITLE_CONFIG.length}</b>. Кожен знайдений тип додає +10% до ваги випадіння всіх титулів із початковим шансом менше 1%.</div><div class="alm-advanced-chance-list">${chances}</div></div>
                <div class="alm-advanced-leaderboards"><div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за кількістю відкритих титулів</div><div id="alm-title-total-lb-list" class="alm-snow-lb-list">Завантаження...</div></div><div class="alm-advanced-card"><div class="alm-side-panel-title">👑 Топ за найкращим титулом</div><div id="alm-title-best-lb-list" class="alm-snow-lb-list">Завантаження...</div></div></div>`;
        }

        if (step === 180) {
            const cooldown = s.recycleCooldownEndMs && now < s.recycleCooldownEndMs ? (s.recycleCooldownEndMs - now) / 1000 : 0;
            const craft = CRAFT_RECIPES.find(r => r.id === s.craftingItemId);
            const craftLeft = craft && s.craftingEndMs ? Math.max(0, (s.craftingEndMs - now) / 1000) : 0;
            const recipes = CRAFT_RECIPES.map(r => {
                const isOwned = Boolean(owned[r.id]);
                const prereq = !r.requires || r.requires.every(id => owned[id]);
                const isBusy = Boolean(s.craftingItemId);
                const canCraft = canAct && !isOwned && prereq && !isBusy && s.recycledMaterial >= r.materialCost;
                return `<div class="alm-advanced-recipe ${isOwned ? 'completed' : ''}"><div class="alm-advanced-recipe-icon">${r.icon}</div><div class="alm-advanced-recipe-body"><b>${r.name}</b><div class="alm-advanced-muted">${r.desc}</div><div class="alm-advanced-recipe-meta">${isOwned ? '✅ Виготовлено' : `Ціна: ${r.materialCost} матеріалу • Крафт: ${formatAdvancedDuration(getAdvancedCraftDurationSec(r))}`}${r.requires && !prereq ? '<div class="alm-advanced-warning">🔒 Спочатку виготовте Гумові прискорювачі</div>' : ''}</div></div><button class="alm-advanced-primary" onclick="window.startAuraLarpCraft('${r.id}')" ${canCraft ? '' : 'disabled'}>${isOwned ? 'Готово' : 'Крафт'}</button></div>`;
            }).join('');
            const activeCraftDuration = craft ? (Number(s.craftingDurationSec) > 0 ? Number(s.craftingDurationSec) : craft.craftSec) : 0;
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">♻️ Кімната 180 — Переробка та майстерня</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">🗑️ Сміття <b id="alm-recycle-trash">${formatTrashValue(s.trash)}</b></div><div class="alm-advanced-stat">🔥❄️ Вогняні сніжинки <b id="alm-recycle-fire-snow">${formatFireSnowValue(s.fireSnow)}</b></div><div class="alm-advanced-stat">♻️ Матеріал <b id="alm-recycled-material">${formatWholeNumber(s.recycledMaterial)}</b></div></div>
                <div class="alm-advanced-card ${canAct ? '' : 'dimmed'}"><div class="alm-side-panel-title">♻️ Переробити ресурси</div><div class="alm-advanced-muted">1 000 000 сміття + 1 000 вогняних сніжинок = 10 переробленого матеріалу. Перезарядка 20 секунд.</div><button id="alm-recycle-btn" class="alm-advanced-primary full" onclick="window.recycleAuraLarpMaterials()" ${canAct && !cooldown && s.trash >= RECYCLE_TRASH_COST && s.fireSnow >= RECYCLE_FIRE_SNOW_COST ? '' : 'disabled'}>${cooldown ? `⏳ ${cooldown.toFixed(1)} сек` : 'Переробити'}</button></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🛠️ Майстерня</div>${craft ? `<div class="alm-advanced-craft-progress"><b>${craft.icon} ${craft.name}</b><div class="alm-advanced-progress"><div id="alm-craft-progress" style="width:${Math.max(0, Math.min(100, (1 - craftLeft / activeCraftDuration) * 100))}%"></div></div><span id="alm-craft-timer">Залишилось: ${formatAdvancedDuration(craftLeft)}</span></div>` : '<div class="alm-advanced-muted">Зараз нічого не виготовляється.</div>'}<div class="alm-advanced-recipe-list">${recipes}</div></div>`;
        }

        if (step === 190) {
            const particles = activeMagicParticles.map(item => `<div class="alm-magic-particle ${item.isLarge ? 'large' : ''}" data-magic-id="${item.id}" title="${item.isLarge ? 'Велика частинка — x5 магії' : 'Частинка магії'}" style="left:${item.xPct}%;top:${item.yPct}%;">✦</div>`).join('');
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">✨ Кімната 190 — Джерело магії</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">✨ Магія <b id="alm-magic-balance">${formatWholeNumber(s.magic)}</b></div><div class="alm-advanced-stat">📚 Зібрано всього <b id="alm-magic-total">${formatWholeNumber(s.totalMagic)}</b></div><div class="alm-advanced-stat">🔮 Концентрація <b id="alm-magic-concentration">${s.magicConcentration.toFixed(1)}%</b></div></div>
                <div class="alm-advanced-card ${canAct ? '' : 'dimmed'}"><div class="alm-side-panel-title">🪄 Зона збирання частинок</div><div class="alm-advanced-muted">Клікайте по частинках або проводьте курсором/пальцем. Одночасно з’являється до 3 частинок; кожна дає ${formatWholeNumber(getMagicMultiplier())} магії.</div><div id="alm-magic-zone" class="alm-magic-zone ${canAct ? '' : 'disabled-zone'}"><div class="alm-magic-zone-top">Частинки: <b id="alm-magic-particle-count">${activeMagicParticles.length}/3</b></div>${particles}<div class="alm-magic-zone-hint">${canAct ? 'Збирайте ✦, доки вони не зникли!' : 'Підійдіть на 190 сходинку'}</div></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🔧 Прокачки магії</div><div class="alm-advanced-upgrade"><div><b id="alm-magic-mult-current">x${getMagicMultiplier()} магії</b><div class="alm-advanced-muted" id="alm-magic-mult-next">Рівень ${s.magicMultLvl || 0}; наступне: x${getMagicMultiplier() + 1}</div><div class="alm-advanced-muted" id="alm-magic-mult-cost">Ціна: ${formatWholeNumber(getMagicMultUpgradeCost())} магії</div></div><button id="alm-magic-mult-upgrade-btn" class="alm-advanced-primary" onclick="window.buyAuraLarpMagicMult()" ${canAct && s.magic >= getMagicMultUpgradeCost() ? '' : 'disabled'}>+</button></div><div class="alm-advanced-upgrade"><div><b id="alm-magic-larp-current">x${getMagicLarpMultiplier().toFixed(2)} ларпів</b><div class="alm-advanced-muted" id="alm-magic-larp-next">Рівень ${s.magicLarpLvl || 0}; наступне: x${(getMagicLarpMultiplier() + 0.1).toFixed(2)}</div><div class="alm-advanced-muted" id="alm-magic-larp-cost">Ціна: ${formatWholeNumber(getMagicLarpUpgradeCost())} магії</div></div><button id="alm-magic-larp-upgrade-btn" class="alm-advanced-primary" onclick="window.buyAuraLarpMagicLarp()" ${canAct && s.magic >= getMagicLarpUpgradeCost() ? '' : 'disabled'}>+</button></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за зібраною магією</div><div id="alm-magic-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>`;
        }

        if (step === 200) {
            const level = getPotionLevel();
            const activeEffects = POTION_CONFIG.filter(p => (s.potionEffects[p.effectKey] || 0) > 0).map(p => `<div class="alm-advanced-effect" id="alm-potion-effect-${p.id}">${p.icon} <b>${p.name}</b> — ${formatAdvancedDuration(s.potionEffects[p.effectKey])}</div>`).join('');
            const brew = POTION_CONFIG.find(p => p.id === s.potionBrewId);
            const brewLeft = brew && s.potionBrewEndMs ? Math.max(0, (s.potionBrewEndMs - now) / 1000) : 0;
            const activeBrewDuration = brew ? (Number(s.potionBrewDurationSec) > 0 ? Number(s.potionBrewDurationSec) : getAdvancedPotionBrewDurationSec(brew)) : 0;
            const potionQueue = Array.isArray(s.potionBrewQueue) ? s.potionBrewQueue : [];
            const potionQueueCapacity = getPotionQueueCapacity();
            const queuedPotionsHtml = potionQueue.length
                ? potionQueue.map((id, index) => {
                    const queuedPotion = POTION_CONFIG.find(p => p.id === id);
                    return queuedPotion ? `<div class="alm-advanced-muted">${index + 1}. ${queuedPotion.icon} ${queuedPotion.name} <span style="color:#94a3b8;">(оплачено)</span></div>` : '';
                }).join('')
                : '<div class="alm-advanced-muted">Черга порожня.</div>';
            const recipes = POTION_CONFIG.map(p => {
                const count = s.potionInventory[p.id] || 0;
                const locked = level < p.requiredLvl;
                const queueIsFull = Boolean(s.potionBrewId) && potionQueue.length >= potionQueueCapacity;
                const canBrew = canAct && !locked && s.magic >= p.cost && !queueIsFull;
                const brewDurationSec = getAdvancedPotionBrewDurationSec(p);
                const actionLabel = s.potionBrewId ? 'У чергу' : 'Зварити';
                return `<div class="alm-advanced-recipe"><div class="alm-advanced-recipe-icon">${p.icon}</div><div class="alm-advanced-recipe-body"><b>${p.name}</b><div class="alm-advanced-muted">${p.effectText}</div><div class="alm-advanced-recipe-meta">${p.cost.toLocaleString('uk-UA')} магії • ${formatAdvancedDuration(brewDurationSec)} • Потрібен рівень ${p.requiredLvl} • У запасі: ${count}</div>${locked ? `<div class="alm-advanced-warning">🔒 Потрібен ${p.requiredLvl} рівень зіллєваріння</div>` : ''}</div><div class="alm-advanced-recipe-actions"><button class="alm-advanced-primary" onclick="window.brewAuraLarpPotion('${p.id}')" ${canBrew ? '' : 'disabled'}>${actionLabel}</button><button class="alm-advanced-secondary" onclick="window.useAuraLarpPotion('${p.id}')" ${canAct && count > 0 ? '' : 'disabled'}>Використати (${count})</button></div></div>`;
            }).join('');
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">🧪 Кімната 200 — Алхімічна майстерня</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">✨ Магія <b id="alm-potion-magic">${formatWholeNumber(s.magic)}</b></div><div class="alm-advanced-stat">🧪 Зварено <b id="alm-potions-total">${formatWholeNumber(s.potionsBrewedTotal)}</b></div><div class="alm-advanced-stat">📖 Рівень <b id="alm-potion-level">${level}/8</b></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">⚗️ Варіння зілля</div>${brew ? `<div class="alm-advanced-craft-progress"><b>${brew.icon} ${brew.name}</b><div class="alm-advanced-progress"><div id="alm-potion-brew-progress" style="width:${Math.max(0, Math.min(100, (1 - brewLeft / activeBrewDuration) * 100))}%"></div></div><span id="alm-potion-brew-timer">Залишилось: ${formatAdvancedDuration(brewLeft)}</span></div>` : '<div class="alm-advanced-muted">Зараз зілля не вариться.</div>'}<div class="alm-advanced-muted" style="margin-top:8px;">Черга: <b>${potionQueue.length}/${potionQueueCapacity}</b> додаткових зіль (рівень ${level} відкриває ${potionQueueCapacity} місць).</div><div style="margin-top:6px;">${queuedPotionsHtml}</div><div class="alm-advanced-muted" style="margin-top:8px;">Досвід: кожне завершене зілля додає 1. Рівні: 2 зілля → Lv.2; 6 → Lv.3; 15 → Lv.4; 30 → Lv.5; 50 → Lv.6; 75 → Lv.7; 100 → Lv.8.</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">📜 Рецепти та інвентар</div><div class="alm-advanced-recipe-list">${recipes}</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🧴 Активні ефекти (час іде, поки гра відкрита)</div>${activeEffects || '<div class="alm-advanced-muted">Немає активних зіль.</div>'}</div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за зіллєварінням</div><div id="alm-potion-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>`;
        }

        if (step === 210) {
            const totalBoost = getAchievementBonusMultiplier();
            const categories = ACHIEVEMENT_CONFIG.map(category => {
                const stat = Number(s[category.stat] || 0);
                const tiers = category.tiers.map(tier => `<div class="alm-achievement-tier ${stat >= tier.value ? 'unlocked' : ''}"><span>${stat >= tier.value ? '✅' : '🔒'} ${formatWholeNumber(tier.value)}</span><b>x${tier.mult.toFixed(1)}</b></div>`).join('');
                return `<div class="alm-achievement-card"><div class="alm-achievement-title">${category.icon} ${category.name}</div><div class="alm-advanced-muted">Поточне значення: ${formatWholeNumber(stat)}</div><div class="alm-achievement-tiers">${tiers}</div></div>`;
            }).join('');
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">🏆 Кімната 210 — Зала досягнень</div><div class="alm-advanced-card"><div class="alm-achievement-total">Загальний постійний буст до ларпів <b id="alm-achievement-total">x${totalBoost.toFixed(4)}</b></div><div class="alm-advanced-muted">Кожен відкритий рівень досягнення додає свій бонус (+0.1, +0.2 або +0.3) до загального множника. Буст активується після відкриття 210 сходинки та зберігається назавжди.</div></div><div class="alm-achievement-grid">${categories}</div>`;
        }

        if (step === 220) {
            const phase = s.fishingPhase || 'idle';
            const buttonText = phase === 'bite' ? '⚡ КЛЮЄ! ПІДСІКАЙ!' : phase === 'waiting' ? '🎣 Забрати вудочку' : '🎣 Закинути вудочку';
            const fishMult = getFishMultiplier();
            const fishIndex = s.fishIndex || {};
            const discoveredFishTypes = FISH_CONFIG.filter(fish => Number(fishIndex[fish.id] || 0) > 0).length;
            const fishIndexBonus = getFishIndexBonusMultiplier();
            const fishIndexRows = FISH_CONFIG.map(fish => {
                const caughtCount = Number(fishIndex[fish.id] || 0);
                return `<div class="alm-advanced-chance-row"><span>${fish.icon} ${fish.name}</span><b>${caughtCount > 0 ? `✅ ${formatWholeNumber(caughtCount)} виловів` : '🔒 Не спіймано'}</b><span>${caughtCount > 0 ? '+10%' : '—'}</span></div>`;
            }).join('');
            const fishIndexHtml = fishIndexVisible ? `<div class="alm-advanced-card"><div class="alm-side-panel-title">📖 Індекс спійманої риби</div><div class="alm-advanced-muted">Відкрито видів: <b>${discoveredFishTypes}/12</b> • Бонус до кількості риби: <b>x${fishIndexBonus.toFixed(2)} (+${Math.round((fishIndexBonus - 1) * 100)}%)</b>. Кожен новий вид назавжди додає +10%.</div><div class="alm-advanced-chance-list">${fishIndexRows}</div></div>` : '';
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">🎣 Кімната 220 — Озеро тихих вод</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">🐟 Риба <b id="alm-fish-balance">${formatWholeNumber(s.fish)}</b></div><div class="alm-advanced-stat">📚 Виловлено всього <b id="alm-fish-total">${formatWholeNumber(s.totalFish)}</b></div><div class="alm-advanced-stat">🌊 Концентрація риби <b id="alm-fish-concentration">${s.fishConcentration.toFixed(1)}%</b></div></div>
                <div class="alm-advanced-card"><div class="alm-advanced-inline-row"><div class="alm-side-panel-title">🐟 Колекція риби</div><button class="alm-advanced-secondary" onclick="window.toggleAuraLarpFishIndex()">${fishIndexVisible ? 'Приховати індекс' : '📖 Індекс риби'}</button></div>${fishIndexVisible ? '<div class="alm-advanced-muted">Індекс спійманих видів та постійні бонуси.</div>' : '<div class="alm-advanced-muted">Натисніть «Індекс риби», щоб переглянути всі види та бонуси.</div>'}</div>
                ${fishIndexHtml}
                <div class="alm-advanced-card ${canAct ? '' : 'dimmed'}"><div class="alm-side-panel-title">🌊 Риболовна зона</div><div id="alm-fishing-pond" class="alm-fishing-pond ${phase === 'bite' ? 'is-biting' : ''}"><div class="alm-pond-moon">🌙</div><div class="alm-pond-ripples">〰️ 〰️ 〰️</div><div id="alm-fishing-float" class="alm-fishing-float">🎣</div><div id="alm-fishing-bite-effect" class="alm-fishing-bite-effect" style="display:${phase === 'bite' ? 'block' : 'none'}">❗❗ КЛЮЄ!</div><div class="alm-pond-caption" id="alm-fishing-caption">${phase === 'bite' ? 'ШВИДКО ПІДСІКАЙ — є 1.2 секунди!' : phase === 'waiting' ? 'Поплавок на воді…' : 'Закиньте вудочку та дочекайтеся клювання'}</div></div><button id="alm-fishing-action" class="alm-advanced-primary full ${phase === 'bite' ? 'bite-button' : ''}" onclick="window.castOrReelAuraLarpFishing()" ${canAct ? '' : 'disabled'}>${buttonText}</button><div id="alm-fishing-message" class="alm-advanced-result">${s.lastFishMessage || 'Невідомо, коли клюне. Слідкуйте за поплавком!'}</div><div class="alm-advanced-muted">Клювання триває 1.2 сек. Кожен успішний вилов знижує концентрацію на 2%, відновлення — 1% за 20 сек.</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🔧 Прокачки риболовлі</div><div class="alm-advanced-upgrade"><div><b>x${fishMult} риби</b><div class="alm-advanced-muted">Рівень ${s.fishMultLvl || 0}; наступне: x${fishMult + 1}</div><div class="alm-advanced-muted">Ціна: ${formatWholeNumber(getFishMultUpgradeCost())} риби</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpFishMult()" ${canAct && s.fish >= getFishMultUpgradeCost() ? '' : 'disabled'}>+</button></div><div class="alm-advanced-upgrade"><div><b>x${getFishLarpMultiplier().toFixed(2)} ларпів</b><div class="alm-advanced-muted">Рівень ${s.fishLarpLvl || 0}; наступне: x${(getFishLarpMultiplier() + 0.1).toFixed(2)}</div><div class="alm-advanced-muted">Ціна: ${formatWholeNumber(getFishLarpUpgradeCost())} риби</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpFishLarp()" ${canAct && s.fish >= getFishLarpUpgradeCost() ? '' : 'disabled'}>+</button></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за виловленою рибою</div><div id="alm-fish-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">💎 Топ за найрідкіснішою спійманою рибою</div><div class="alm-advanced-muted">У рейтингу враховується найрідкісніший вид, який гравець хоча б раз спіймав.</div><div id="alm-fish-rare-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>`;
        }
        return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">Кімната ${step}</div>`;
    }

    function renderRoomTabHtml() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();

        const roomLabels = {
            10: '10 сх. • ',
            20: '20 сх. • ',
            30: '30 сх. • ',
            40: '40 сх. • ',
            50: '50 сх. • ',
            60: '60 сх. • ',
            70: '70 сх. • ',
            80: '80 сх. • ',
            90: '90 сх. • ',
            110: '110 сх. • ',
            120: '120 сх. • ',
            130: '130 сх. • ',
            140: '140 сх. • ',
            150: '150 сх. • ',
            160: '160 сх. • ',
            170: '170 сх. • ',
            180: '180 сх. • ',
            190: '190 сх. • ',
            200: '200 сх. • ',
            210: '210 сх. • ',
            220: '220 сх. • ',
            230: '230 сх. • ',
            240: '240 сх. • ',
            250: '250 сх. • ',
            260: '260 сх. • '
        };

        let selectorHtml = `<div class="alm-room-selector">`;
        ROOM_STEPS.forEach(stepNum => {
            const unlocked = s.maxUnlockedStep >= stepNum;
            const active = activeRoomStep === stepNum;
            selectorHtml += `
                <button class="alm-room-pill ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}"
                        onclick="window.openAuraLarpRoomAtStep(${stepNum})">
                    ${unlocked ? '🚪' : '🔒'} ${roomLabels[stepNum]}
                </button>
            `;
        });
        selectorHtml += `</div>`;

        const isRoomUnlocked = s.maxUnlockedStep >= activeRoomStep;
        const isAtThisRoom = s.currentStep === activeRoomStep && s.targetStep === activeRoomStep;

        let accessBannerHtml = '';
        if (!isRoomUnlocked) {
            accessBannerHtml = `
                <div class="alm-room-alert locked">
                    <span>🔒 Кімната ${activeRoomStep} сходинки заблокована. Спочатку відкрийте ${activeRoomStep} сходинку!</span>
                </div>
            `;
        } else if (!isAtThisRoom) {
            const tpReadyBtn = isTeleporterActive()
                ? `<button class="alm-mini-go-btn" style="background:#a855f7;color:#fff;margin-right:4px;" onclick="window.teleportAuraLarpToStep(${activeRoomStep})">🌀 ТП (${getTeleportTravelSeconds()}с)</button>`
                : '';
            accessBannerHtml = `
                <div class="alm-room-alert warning">
                    <span>⚠️ Персонаж на <b>${s.currentStep} сходинці</b>. Потрібно підійти на <b>${activeRoomStep} сходинку</b>!</span>
                    <div style="display:flex;gap:4px;flex-shrink:0;">
                        ${tpReadyBtn}
                        <button class="alm-mini-go-btn" onclick="window.moveAuraLarpToStep(${activeRoomStep})">Підійти</button>
                    </div>
                </div>
            `;
        }

        if ([170, 180, 190, 200, 210, 220, 230, 240, 250, 260].includes(activeRoomStep)) {
            return renderAdvancedRoomHtml(activeRoomStep, selectorHtml, accessBannerHtml);
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 10 СХОДИНКИ
        // ------------------------------------------
        if (activeRoomStep === 10) {
            const currentMult = getRoomLarpMultiplier();
            const nextMult = getNextRoomLarpMultiplier();
            const cost = getRoomUpgradeCost();
            const canBuy = canInteractWithRoom(10) && s.larp >= cost;

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">🚪 Кімната 10 сходинки — Базовий підсилювач</div>
                    <div class="alm-hero-upg-card ${canInteractWithRoom(10) ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⚡</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Множник Ларпів <span class="alm-lvl-pill">Рівень ${s.roomMultLvl}</span></div>
                            <div class="alm-hero-upg-effect">Поточний: <b>x${formatMultValue(currentMult)}</b> → Наступний: <b>x${formatMultValue(nextMult)}</b></div>
                            <div class="alm-hero-upg-cost">Ціна: <b>${formatLarpValue(cost)}</b> ларп</div>
                        </div>
                        <button id="alm-room-buy-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpRoomUpgrade()" ${canBuy ? '' : 'disabled'}>
                            Покращити
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 20 СХОДИНКИ (СНІЖИНКИ)
        // ------------------------------------------
        if (activeRoomStep === 20) {
            const canPlaySnow = canInteractWithRoom(20);
            const snowMult = getSnowMultiplier();
            const nextSnowMult = getNextSnowMultiplier();
            const snowMultCost = getSnowMultUpgradeCost();

            const spawnSec = getSnowSpawnInterval();
            const nextSpawnSec = getNextSnowSpawnInterval();
            const speedLvl = s.snowSpeedLvl || 0;
            const isMaxSpeed = speedLvl >= SNOW_SPEED_MAX_LVL;
            const snowSpeedCost = getSnowSpeedUpgradeCost();

            const snowLarpMult = getSnowLarpMultiplier();
            const nextSnowLarpMult = getNextSnowLarpMultiplier();
            const snowLarpCost = getSnowLarpUpgradeCost();

            const stormActive = isSnowstormActive();
            const stormLeftSec = stormActive ? Math.max(0, (s.stormActiveEndMs - now) / 1000) : 0;

            let flakesHtml = '';
            activeSnowflakes.forEach(flake => {
                const rarityClass = flake.rarity === 'emerald' ? ' emerald' : (flake.rarity === 'gold' ? ' gold' : '');
                flakesHtml += `<div class="alm-snowflake-item${rarityClass}" data-snow-id="${flake.id}" style="left:${flake.xPct}%; top:${flake.yPct}%;">${flake.rarity === 'emerald' ? '❇️' : '❄️'}</div>`;
            });

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                ${stormActive ? `
                    <div class="alm-offline-banner" style="margin-bottom:8px;border-color:rgba(56,189,248,0.65);background:rgba(14,116,144,0.35);color:#bae6fd;">
                        <span>🌨️ <b>Сніжна буря активна!</b> Сніжинки з'являються кожні <b>${getStormSnowSpawnInterval()} сек</b> (залишилось <b id="alm-room20-storm-timer">${formatTimerMmSs(stormLeftSec)}</b>)</span>
                    </div>
                ` : ''}
                <div class="alm-room-split-grid ${canPlaySnow ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>❄️ Баланс: <b id="alm-snow-balance" style="color:#38bdf8;">${formatSnowValue(s.snow)}</b></span>
                            <span>Зібрано всього: <b id="alm-snow-total" style="color:#7dd3fc;">${formatSnowValue(s.totalSnow)}</b></span>
                        </div>
                        <div id="alm-snow-zone" class="alm-snow-zone ${canPlaySnow ? '' : 'disabled-zone'}">
                            <div class="alm-zone-counter" id="alm-snow-active-count">${activeSnowflakes.length} / ${MAX_SNOWFLAKES}</div>
                            <div class="alm-snow-hint">${canPlaySnow ? 'Проведіть пальцем або курсором по сніжинках!' : 'Підійдіть на 20 сходинку для збору'}</div>
                            ${flakesHtml}
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">❄️ Прокачки за сніжинки</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x2 Сніжинки <span class="alm-lvl-pill">Lv.${s.snowMultLvl}</span></div>
                                        <div class="alm-compact-upg-desc">Збір: x${formatMultValue(snowMult)} → x${formatMultValue(nextSnowMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatSnowValue(snowMultCost)} ❄️</div>
                                    </div>
                                    <button id="alm-snow-upg-mult-btn" class="alm-compact-upg-btn snow"
                                            onclick="window.buyAuraLarpSnowMult()"
                                            ${canPlaySnow && s.snow >= snowMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Швидкість сніжинок <span class="alm-lvl-pill">Lv.${speedLvl}/${SNOW_SPEED_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${isMaxSpeed ? 'Максимум: 0.2 сек' : `Спавн: ${spawnSec}с → ${nextSpawnSec}с`}</div>
                                        <div class="alm-compact-upg-cost">${isMaxSpeed ? 'МАКС' : `Ціна: ${formatSnowValue(snowSpeedCost)} ❄️`}</div>
                                    </div>
                                    <button id="alm-snow-upg-speed-btn" class="alm-compact-upg-btn snow"
                                            onclick="window.buyAuraLarpSnowSpeed()"
                                            ${!isMaxSpeed && canPlaySnow && s.snow >= snowSpeedCost ? '' : 'disabled'}>${isMaxSpeed ? '✓' : '+'}</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Множник Ларпів <span class="alm-lvl-pill">Lv.${s.snowLarpMultLvl}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(snowLarpMult)} → x${formatMultValue(nextSnowLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatSnowValue(snowLarpCost)} ❄️</div>
                                    </div>
                                    <button id="alm-snow-upg-larp-btn" class="alm-compact-upg-btn snow"
                                            onclick="window.buyAuraLarpSnowLarp()"
                                            ${canPlaySnow && s.snow >= snowLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по зібраних сніжинках</div>
                            <div id="alm-snow-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 30 СХОДИНКИ (ПРИБИРАННЯ СМІТТЯ)
        // ------------------------------------------
        if (activeRoomStep === 30) {
            const canPlayTrash = canInteractWithRoom(30);
            const trashMult = getTrashMultiplier();
            const nextTrashMult = getNextTrashMultiplier();
            const trashMultCost = getTrashMultUpgradeCost();

            const trashSpawnSec = getTrashSpawnInterval();
            const nextTrashSpawnSec = getNextTrashSpawnInterval();
            const trashSpeedLvl = s.trashSpeedLvl || 0;
            const isMaxTrashSpeed = trashSpeedLvl >= TRASH_SPEED_MAX_LVL;
            const trashSpeedCost = getTrashSpeedUpgradeCost();

            const trashLarpMult = getTrashLarpMultiplier();
            const nextTrashLarpMult = getNextTrashLarpMultiplier();
            const trashLarpCost = getTrashLarpUpgradeCost();

            const cleanerOn = isCleanerActive();
            const cleanerLeftSec = cleanerOn ? Math.max(0, (s.cleanerActiveEndMs - now) / 1000) : 0;

            let trashHtml = '';
            activeTrashItems.forEach(item => {
                const rarityClass = item.rarity === 'emerald' ? ' emerald' : (item.rarity === 'gold' ? ' gold' : '');
                trashHtml += `<div class="alm-trash-item${rarityClass}" data-trash-id="${item.id}" style="left:${item.xPct}%; top:${item.yPct}%;">${item.icon}</div>`;
            });

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                ${cleanerOn ? `
                    <div class="alm-offline-banner" style="margin-bottom:8px;border-color:rgba(74,222,128,0.65);background:rgba(20,83,45,0.45);color:#bbf7d0;">
                        <span>🧹 <b>Прибиральник працює!</b> Усе сміття автоматично збирається у смітник (залишилось <b id="alm-room30-cleaner-timer">${formatTimerMmSs(cleanerLeftSec)}</b>)</span>
                    </div>
                ` : ''}
                <div class="alm-room-split-grid ${canPlayTrash ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>🗑️ Баланс: <b id="alm-trash-balance" style="color:#facc15;">${formatTrashValue(s.trash)}</b></span>
                            <span>Прибрано всього: <b id="alm-trash-total" style="color:#fde047;">${formatTrashValue(s.totalTrash)}</b></span>
                        </div>
                        <div id="alm-trash-zone" class="alm-trash-zone ${canPlayTrash ? '' : 'disabled-zone'}">
                            <div class="alm-zone-counter" id="alm-trash-active-count">${activeTrashItems.length} / ${MAX_TRASH_ITEMS}</div>
                            <div class="alm-snow-hint">${cleanerOn ? '🧹 Прибиральник миттєво збирає сміття!' : (canPlayTrash ? 'Перетягніть сміття у смітник внизу!' : 'Підійдіть на 30 сходинку для прибирання')}</div>
                            ${trashHtml}
                            <div id="alm-trash-bin" class="alm-trash-bin">
                                <span class="alm-trash-bin-icon">🗑️</span>
                                <span class="alm-trash-bin-text">Смітник</span>
                            </div>
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🗑️ Прокачки за сміття</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x2 Сміття <span class="alm-lvl-pill">Lv.${s.trashMultLvl}</span></div>
                                        <div class="alm-compact-upg-desc">Прибирання: x${trashMult} → x${nextTrashMult}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatTrashValue(trashMultCost)} 🗑️</div>
                                    </div>
                                    <button id="alm-trash-upg-mult-btn" class="alm-compact-upg-btn trash"
                                            onclick="window.buyAuraLarpTrashMult()"
                                            ${canPlayTrash && s.trash >= trashMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Поява сміття <span class="alm-lvl-pill">Lv.${trashSpeedLvl}/${TRASH_SPEED_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${isMaxTrashSpeed ? 'Максимум: 0.4 сек' : `Спавн: ${trashSpawnSec}с → ${nextTrashSpawnSec}с`}</div>
                                        <div class="alm-compact-upg-cost">${isMaxTrashSpeed ? 'МАКС' : `Ціна: ${formatTrashValue(trashSpeedCost)} 🗑️`}</div>
                                    </div>
                                    <button id="alm-trash-upg-speed-btn" class="alm-compact-upg-btn trash"
                                            onclick="window.buyAuraLarpTrashSpeed()"
                                            ${!isMaxTrashSpeed && canPlayTrash && s.trash >= trashSpeedCost ? '' : 'disabled'}>${isMaxTrashSpeed ? '✓' : '+'}</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Множник Ларпів <span class="alm-lvl-pill">Lv.${s.trashLarpMultLvl}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(trashLarpMult)} → x${formatMultValue(nextTrashLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatTrashValue(trashLarpCost)} 🗑️</div>
                                    </div>
                                    <button id="alm-trash-upg-larp-btn" class="alm-compact-upg-btn trash"
                                            onclick="window.buyAuraLarpTrashLarp()"
                                            ${canPlayTrash && s.trash >= trashLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по прибраному сміттю</div>
                            <div id="alm-trash-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 40 СХОДИНКИ (ШВИДКІСТЬ ТА ОФЛАЙН-ФАРМ)
        // ------------------------------------------
        if (activeRoomStep === 40) {
            const canAct40 = canInteractWithRoom(40);
            const curSpeed = getCharacterMoveSpeed();
            const nextSpeed = getNextCharacterMoveSpeed();
            const speedBonusPct = (s.stepSpeedLvl || 0) * SPEED_UPG_STEP_PCT;
            const speedCost = getSpeedUpgradeCost();
            const canBuySpeed = canAct40 && s.larp >= speedCost;

            const offlineLvl = s.offlineLarpLvl || 0;
            const isMaxOffline = offlineLvl >= OFFLINE_UPG_MAX_LVL;
            const curOfflinePct = getOfflineLarpPercent();
            const nextOfflinePct = getNextOfflineLarpPercent();
            const offlineCost = getOfflineUpgradeCost();
            const canBuyOffline = !isMaxOffline && canAct40 && s.larp >= offlineCost;

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">⚡ Кімната 40 сходинки — Прискорення та Офлайн-фарм</div>

                    <div class="alm-hero-upg-card ${canAct40 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🏃</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Швидкість пересування <span class="alm-lvl-pill">Рівень ${s.stepSpeedLvl || 0}</span></div>
                            <div class="alm-hero-upg-effect">Бонус: <b>+${speedBonusPct}%</b> (${formatMultValue(curSpeed)} → ${formatMultValue(nextSpeed)} сх/сек)</div>
                            <div class="alm-hero-upg-cost">Ціна: <b>${formatLarpValue(speedCost)}</b> ларп</div>
                        </div>
                        <button id="alm-speed-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpStepSpeed()" ${canBuySpeed ? '' : 'disabled'}>
                            Покращити
                        </button>
                    </div>

                    <div class="alm-hero-upg-card ${canAct40 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🌙</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Офлайн-заробіток ларпів <span class="alm-lvl-pill">Рівень ${offlineLvl}/${OFFLINE_UPG_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">
                                ${isMaxOffline
                                    ? `Максимум: <b>100%</b> від доходу найвищої сходинки (${getHighestUnlockedStepNumber()} сх.)`
                                    : `Офлайн-дохід: <b>${curOfflinePct}%</b> → <b>${nextOfflinePct}%</b> (від ${getHighestUnlockedStepNumber()} сх.)`}
                            </div>
                            <div class="alm-hero-upg-cost">${isMaxOffline ? 'МАКСИМАЛЬНИЙ РІВЕНЬ' : `Ціна: <b>${formatLarpValue(offlineCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-offline-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpOfflineUpgrade()" ${canBuyOffline ? '' : 'disabled'}>
                            ${isMaxOffline ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 50 СХОДИНКИ (БОЙОВА КВОЧКА / КОГУТ / ЗОЛОТИЙ КОГУТ ТА ПІР'Я)
        // ------------------------------------------
        if (activeRoomStep === 50) {
            const canFight = canInteractWithRoom(50);
            const isRespawning = Boolean(s.chickenRespawnEndMs && now < s.chickenRespawnEndMs);
            const respawnLeftSec = isRespawning ? Math.max(0, (s.chickenRespawnEndMs - now) / 1000) : 0;

            const mobCfg = getRoom50MobConfig(s.room50MobType);
            const clickDmg = getChickenClickDamage();
            const respawnDur = getChickenRespawnDurationSec();
            const hpPct = Math.max(0, Math.min(100, (s.chickenHp / mobCfg.maxHp) * 100));
            const featherDrop = Math.round(CHICKEN_BASE_FEATHER_DROP * mobCfg.featherBonusMult * getFeatherMultiplier());

            const fMult = getFeatherMultiplier();
            const nextFMult = getNextFeatherMultiplier();
            const fMultCost = getFeatherMultUpgradeCost();

            const fLarpMult = getFeatherLarpMultiplier();
            const nextFLarpMult = getNextFeatherLarpMultiplier();
            const fLarpCost = getFeatherLarpUpgradeCost();

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-room-split-grid ${canFight ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>🪶 Пір'я: <b id="alm-feather-balance" style="color:#fb923c;">${formatFeatherValue(s.feathers)}</b></span>
                            <span>Зібрано всього: <b id="alm-feather-total" style="color:#fdba74;">${formatFeatherValue(s.totalFeathers)}</b></span>
                        </div>
                        <div id="alm-chicken-arena" class="alm-chicken-arena ${canFight ? '' : 'disabled-zone'}">
                            <div class="alm-chicken-hp-wrap">
                                <div class="alm-chicken-hp-bar">
                                    <div id="alm-chicken-hp-fill" class="alm-chicken-hp-fill" style="width:${hpPct}%;"></div>
                                    <div id="alm-chicken-hp-text" class="alm-chicken-hp-text">${formatWholeNumber(Math.ceil(s.chickenHp))} / ${formatWholeNumber(mobCfg.maxHp)} HP</div>
                                </div>
                            </div>

                            ${isRespawning ? `
                                <div class="alm-chicken-respawn-box">
                                    <div style="font-size:2.4rem;margin-bottom:6px;">🥚</div>
                                    <div style="font-weight:900;color:#fb923c;font-size:0.95rem;">Наступний птах вилупиться через:</div>
                                    <div id="alm-chicken-respawn-timer" style="font-size:1.35rem;font-weight:900;color:#fff;margin-top:4px;">${formatTimerMmSs(respawnLeftSec)}</div>
                                </div>
                            ` : `
                                <button id="alm-chicken-mob-btn" class="alm-chicken-mob-btn ${mobCfg.btnClass}" onclick="window.attackAuraLarpChicken(event)" ${canFight ? '' : 'disabled'}>
                                    <div class="alm-chicken-sprite">${mobCfg.icon}</div>
                                    <div style="font-weight:900;font-size:0.92rem;color:#fff;margin-top:4px;">${mobCfg.name}</div>
                                    <div style="font-size:0.75rem;color:#fdba74;font-weight:800;">Клік: -${clickDmg} HP • Дроп: +${formatFeatherValue(featherDrop)} 🪶${mobCfg.featherBonusMult > 1 ? ` (x${mobCfg.featherBonusMult})` : ''}</div>
                                </button>
                            `}

                            <div class="alm-zone-bottom-pill">⏱️ Респавн: ${formatDurationUk(respawnDur)} • ⚔️ Шкода: ${clickDmg} • 🐓 Когутів вбито: ${s.roostersKilled || 0}</div>
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🪶 Прокачки за пір'я</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.4 Пір'я <span class="alm-lvl-pill">Lv.${s.featherMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Дроп: x${formatMultValue(fMult)} → x${formatMultValue(nextFMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatFeatherValue(fMultCost)} 🪶</div>
                                    </div>
                                    <button id="alm-feather-upg-mult-btn" class="alm-compact-upg-btn feather"
                                            onclick="window.buyAuraLarpFeatherMult()"
                                            ${canFight && s.feathers >= fMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.3 Ларпи <span class="alm-lvl-pill">Lv.${s.featherLarpMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(fLarpMult)} → x${formatMultValue(nextFLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatFeatherValue(fLarpCost)} 🪶</div>
                                    </div>
                                    <button id="alm-feather-upg-larp-btn" class="alm-compact-upg-btn feather"
                                            onclick="window.buyAuraLarpFeatherLarp()"
                                            ${canFight && s.feathers >= fLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по зібраному пір'ю</div>
                            <div id="alm-feather-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 60 СХОДИНКИ (ШАНСИ ЗОЛОТИХ х10 ТА СМАРАГДОВИХ х1000)
        // ------------------------------------------
        if (activeRoomStep === 60) {
            const canAct60 = canInteractWithRoom(60);

            const gsLvl = s.goldSnowLvl || 0;
            const gsMax = gsLvl >= GOLD_SNOW_MAX_LVL;
            const gsPct = getGoldSnowChancePct();
            const gsNextPct = Number((gsPct + GOLD_SNOW_STEP_PCT).toFixed(2));
            const gsCost = getGoldSnowUpgradeCost();

            const esLvl = s.emeraldSnowLvl || 0;
            const esMax = esLvl >= EMERALD_SNOW_MAX_LVL;
            const esPct = getEmeraldSnowChancePct();
            const esNextPct = Number((esPct + EMERALD_SNOW_STEP_PCT).toFixed(2));
            const esCost = getEmeraldSnowUpgradeCost();

            const gtLvl = s.goldTrashLvl || 0;
            const gtMax = gtLvl >= GOLD_TRASH_MAX_LVL;
            const gtPct = getGoldTrashChancePct();
            const gtNextPct = Number((gtPct + GOLD_TRASH_STEP_PCT).toFixed(2));
            const gtCost = getGoldTrashUpgradeCost();

            const etLvl = s.emeraldTrashLvl || 0;
            const etMax = etLvl >= EMERALD_TRASH_MAX_LVL;
            const etPct = getEmeraldTrashChancePct();
            const etNextPct = Number((etPct + EMERALD_TRASH_STEP_PCT).toFixed(2));
            const etCost = getEmeraldTrashUpgradeCost();

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">💎 Кімната 60 сходинки — Шанси рідкісних сніжинок та сміття</div>

                    <div class="alm-hero-upg-card ${canAct60 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🌟</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Шанс золотої сніжинки (x10) <span class="alm-lvl-pill">Lv.${gsLvl}/${GOLD_SNOW_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${gsMax ? `Максимум: <b>100%</b>` : `Шанс: <b>${gsPct}%</b> → <b>${gsNextPct}%</b>`}</div>
                            <div class="alm-hero-upg-cost">${gsMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(gsCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-goldsnow-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpGoldSnow()" ${!gsMax && canAct60 && s.larp >= gsCost ? '' : 'disabled'}>
                            ${gsMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card emerald-theme ${canAct60 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">❇️</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Шанс смарагдової сніжинки (x1000) <span class="alm-lvl-pill">Lv.${esLvl}</span></div>
                            <div class="alm-hero-upg-effect">${esMax ? `Максимум: <b>100%</b>` : `Шанс: <b>${esPct}%</b> → <b>${esNextPct}%</b>`}</div>
                            <div class="alm-hero-upg-cost">${esMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(esCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-emsnow-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpEmeraldSnow()" ${!esMax && canAct60 && s.larp >= esCost ? '' : 'disabled'}>
                            ${esMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card ${canAct60 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">✨</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Шанс золотого сміття (x10) <span class="alm-lvl-pill">Lv.${gtLvl}/${GOLD_TRASH_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${gtMax ? `Максимум: <b>100%</b>` : `Шанс: <b>${gtPct}%</b> → <b>${gtNextPct}%</b>`}</div>
                            <div class="alm-hero-upg-cost">${gtMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(gtCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-goldtrash-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpGoldTrash()" ${!gtMax && canAct60 && s.larp >= gtCost ? '' : 'disabled'}>
                            ${gtMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card emerald-theme ${canAct60 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">💚</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Шанс смарагдового сміття (x1000) <span class="alm-lvl-pill">Lv.${etLvl}</span></div>
                            <div class="alm-hero-upg-effect">${etMax ? `Максимум: <b>100%</b>` : `Шанс: <b>${etPct}%</b> → <b>${etNextPct}%</b>`}</div>
                            <div class="alm-hero-upg-cost">${etMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(etCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-emtrash-upg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpEmeraldTrash()" ${!etMax && canAct60 && s.larp >= etCost ? '' : 'disabled'}>
                            ${etMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 70 СХОДИНКИ (ОБ'ЄДНАННЯ ОВОЧІВ ТА ФРУКТІВ — ВІТАМІНИ)
        // ------------------------------------------
        if (activeRoomStep === 70) {
            const canMerge = canInteractWithRoom(70);
            const vitMult = getVitaminMultiplier();
            const nextVitMult = getNextVitaminMultiplier();
            const vitMultCost = getVitaminMultUpgradeCost();

            const lv2Lvl = s.mergeLv2ChanceLvl || 0;
            const lv2Max = lv2Lvl >= MERGE_LV2_MAX_LVL;
            const lv2Pct = getMergeLv2ChancePct();
            const nextLv2Pct = getNextMergeLv2ChancePct();
            const lv2Cost = getMergeLv2UpgradeCost();

            const mergeLarpMult = getMergeLarpMultiplier();
            const nextMergeLarpMult = getNextMergeLarpMultiplier();
            const mergeLarpCost = getMergeLarpUpgradeCost();

            let itemsHtml = '';
            activeMergeItems.forEach(item => {
                const meta = getMergeMetaByLevel(item.level);
                itemsHtml += `
                    <div class="alm-merge-item" data-merge-id="${item.id}" style="left:${item.xPct}%; top:${item.yPct}%;">
                        <span class="alm-merge-emoji">${meta.icon}</span>
                        <span class="alm-merge-lvl-badge">Lv.${item.level}</span>
                    </div>
                `;
            });

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-room-split-grid ${canMerge ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>💊 Вітаміни: <b id="alm-vitamin-balance" style="color:#4ade80;">${formatVitaminValue(s.vitamins)}</b></span>
                            <span>Зібрано всього: <b id="alm-vitamin-total" style="color:#86efac;">${formatVitaminValue(s.totalVitamins)}</b></span>
                        </div>
                        <div id="alm-merge-zone" class="alm-merge-zone ${canMerge ? '' : 'disabled-zone'}">
                            <div class="alm-zone-counter" id="alm-merge-active-count">${activeMergeItems.length} / ${MAX_MERGE_ITEMS}</div>
                            <div class="alm-snow-hint">${canMerge ? 'Перетягуйте однакові овочі/фрукти один на одного!' : 'Підійдіть на 70 сходинку для об\'єднання'}</div>
                            ${itemsHtml}
                            <div class="alm-zone-bottom-pill">🥒→🍅→🥕→🫑→🌽→🍆→🥦→🍎→🍐→🍊→🍌→🍇→🍓→🍑→🍍→🍉</div>
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">💊 Прокачки за вітаміни</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.5 Вітаміни <span class="alm-lvl-pill">Lv.${s.vitaminMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Нагорода: x${formatMultValue(vitMult)} → x${formatMultValue(nextVitMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatVitaminValue(vitMultCost)} 💊</div>
                                    </div>
                                    <button id="alm-merge-upg-mult-btn" class="alm-compact-upg-btn emerald"
                                            onclick="window.buyAuraLarpVitaminMult()"
                                            ${canMerge && s.vitamins >= vitMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Шанс Помідора (Lv.2) <span class="alm-lvl-pill">Lv.${lv2Lvl}/${MERGE_LV2_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${lv2Max ? 'Максимум: 100% 🍅' : `Шанс: ${lv2Pct}% → ${nextLv2Pct}%`}</div>
                                        <div class="alm-compact-upg-cost">${lv2Max ? 'МАКС' : `Ціна: ${formatVitaminValue(lv2Cost)} 💊`}</div>
                                    </div>
                                    <button id="alm-merge-upg-lv2-btn" class="alm-compact-upg-btn emerald"
                                            onclick="window.buyAuraLarpMergeLv2()"
                                            ${!lv2Max && canMerge && s.vitamins >= lv2Cost ? '' : 'disabled'}>${lv2Max ? '✓' : '+'}</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.2 Ларпи <span class="alm-lvl-pill">Lv.${s.mergeLarpMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(mergeLarpMult)} → x${formatMultValue(nextMergeLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatVitaminValue(mergeLarpCost)} 💊</div>
                                    </div>
                                    <button id="alm-merge-upg-larp-btn" class="alm-compact-upg-btn emerald"
                                            onclick="window.buyAuraLarpMergeLarp()"
                                            ${canMerge && s.vitamins >= mergeLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по зібраних вітамінах</div>
                            <div id="alm-vitamin-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 80 СХОДИНКИ (СНІЖНА БУРЯ)
        // ------------------------------------------
        if (activeRoomStep === 80) {
            const canAct80 = canInteractWithRoom(80);
            const stormActive = s.stormActiveEndMs && now < s.stormActiveEndMs;
            const stormOnCd = s.stormCooldownEndMs && now < s.stormCooldownEndMs;

            const durMin = getStormDurationMinutes();
            const nextDurMin = getNextStormDurationMinutes();
            const durCost = getStormDurationUpgradeCost();

            const cdLvl = s.stormCooldownLvl || 0;
            const cdMax = cdLvl >= STORM_COOLDOWN_MAX_LVL;
            const cdHr = getStormCooldownHours();
            const nextCdHr = getNextStormCooldownHours();
            const cdCost = getStormCooldownUpgradeCost();

            const spdLvl = s.stormSpeedLvl || 0;
            const spdMax = spdLvl >= STORM_SPAWN_MAX_LVL;
            const spdSec = getStormSnowSpawnInterval();
            const nextSpdSec = getNextStormSnowSpawnInterval();
            const spdCost = getStormSpeedUpgradeCost();

            let statusHtml = `<span style="color:#4ade80;font-weight:800;">✅ Сніжна буря готова до запуску!</span>`;
            let btnText = `🌨️ Викликати сніжну бурю (${durMin} хв)`;
            let btnDisabled = !canAct80;

            if (stormActive) {
                const leftSec = Math.max(0, (s.stormActiveEndMs - now) / 1000);
                statusHtml = `<span style="color:#38bdf8;font-weight:900;">🌨️ Сніжна буря вирує! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
                btnText = `🌨️ Буря активна (${formatTimerMmSs(leftSec)})`;
                btnDisabled = true;
            } else if (stormOnCd) {
                const cdLeftSec = Math.max(0, (s.stormCooldownEndMs - now) / 1000);
                statusHtml = `<span style="color:#f59e0b;font-weight:800;">⏳ Перезарядка бурі: ${formatTimerMmSs(cdLeftSec)}</span>`;
                btnText = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
                btnDisabled = true;
            }

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">🌨️ Кімната 80 сходинки — Виклик сніжної бурі</div>

                    <div class="alm-storm-hero-box ${canAct80 ? '' : 'dimmed'}">
                        <div style="font-size:2.6rem;margin-bottom:6px;">🌨️❄️⚡</div>
                        <div style="font-size:0.92rem;color:#cbd5e1;margin-bottom:8px;line-height:1.4;">
                            Під час сніжної бурі на <b>20 сходинці</b> сніжинки з'являються зі швидкістю <b>1 сніжинка / ${spdSec} сек</b> протягом <b>${durMin} хв</b>!
                        </div>
                        <div id="alm-storm-status-text" style="margin-bottom:10px;font-size:0.9rem;">${statusHtml}</div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                            <button id="alm-storm-activate-btn" class="alm-storm-launch-btn" onclick="window.activateAuraLarpSnowstorm()" ${btnDisabled ? 'disabled' : ''}>
                                ${btnText}
                            </button>
                            ${stormActive ? `<button class="alm-mini-go-btn" style="padding:10px 14px;font-size:0.86rem;" onclick="window.goToRoom20FromStorm()">❄️ Бігти на 20 сх.</button>` : ''}
                        </div>
                    </div>

                    <div class="alm-hero-upg-card snow-theme ${canAct80 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⏱️</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Тривалість бурі <span class="alm-lvl-pill">Lv.${s.stormDurationLvl || 0}</span></div>
                            <div class="alm-hero-upg-effect">Тривалість: <b>${durMin} хв</b> → <b>${nextDurMin} хв</b></div>
                            <div class="alm-hero-upg-cost">Ціна: <b>${formatLarpValue(durCost)}</b> ларп</div>
                        </div>
                        <button id="alm-storm-dur-btn" class="alm-hero-upg-btn snow" onclick="window.buyAuraLarpStormDuration()" ${canAct80 && s.larp >= durCost ? '' : 'disabled'}>
                            Покращити
                        </button>
                    </div>

                    <div class="alm-hero-upg-card snow-theme ${canAct80 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🔄</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Перезарядка бурі <span class="alm-lvl-pill">Lv.${cdLvl}/${STORM_COOLDOWN_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${cdMax ? `Мінімум: <b>0.5 год</b>` : `Кулдаун: <b>${cdHr} год</b> → <b>${nextCdHr} год</b>`}</div>
                            <div class="alm-hero-upg-cost">${cdMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(cdCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-storm-cd-btn" class="alm-hero-upg-btn snow" onclick="window.buyAuraLarpStormCooldown()" ${!cdMax && canAct80 && s.larp >= cdCost ? '' : 'disabled'}>
                            ${cdMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card snow-theme ${canAct80 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⚡</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Швидкість сніжної бурі <span class="alm-lvl-pill">Lv.${spdLvl}/${STORM_SPAWN_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${spdMax ? `Максимум: <b>1 сніж. / 0.03 сек</b>` : `Спавн у бурю: <b>${spdSec}с</b> → <b>${nextSpdSec}с</b>`}</div>
                            <div class="alm-hero-upg-cost">${spdMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(spdCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-storm-spd-btn" class="alm-hero-upg-btn snow" onclick="window.buyAuraLarpStormSpeed()" ${!spdMax && canAct80 && s.larp >= spdCost ? '' : 'disabled'}>
                            ${spdMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 90 СХОДИНКИ (ПРОКАЧКИ МОБІВ ДЛЯ 50 ТА 150 КІМНАТ)
        // ------------------------------------------
        if (activeRoomStep === 90) {
            const canAct90 = canInteractWithRoom(90);

            const mdLvl = s.mobDamageLvl || 0;
            const mdMax = mdLvl >= MOB_DMG_MAX_LVL;
            const curDmg = getChickenClickDamage();
            const nextDmg = curDmg + 1;
            const mdCost = getMobDamageUpgradeCost();

            const mrLvl = s.mobRespawnLvl || 0;
            const mrMax = mrLvl >= MOB_SPAWN_MAX_LVL;
            const curRespawnSec = getChickenRespawnDurationSec();
            const nextRespawnSec = Math.max(1, Math.round(CHICKEN_BASE_RESPAWN_SEC * (1 - Math.min(MOB_SPAWN_MAX_LVL, mrLvl + 1) / 100)));
            const curOrgRespawnSec = getOrangutanRespawnDurationSec();
            const mdRespawnCost = getMobRespawnUpgradeCost();

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">⚔️ Кімната 90 сходинки — Прокачки мобів (50 сх. та 150 сх.)</div>

                    <div class="alm-hero-upg-card ${canAct90 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🗡️</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Шкода по мобах <span class="alm-lvl-pill">Lv.${mdLvl}/${MOB_DMG_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${mdMax ? `Максимум: <b>100 HP / удар</b> (Бомба 150 сх.: 15,000)` : `Удар: <b>${curDmg} HP</b> → <b>${nextDmg} HP</b> (Бомба 150 сх.: ${formatWholeNumber(curDmg * 150)})`}</div>
                            <div class="alm-hero-upg-cost">${mdMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(mdCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-mob-dmg-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpMobDamage()" ${!mdMax && canAct90 && s.larp >= mdCost ? '' : 'disabled'}>
                            ${mdMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card ${canAct90 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⏳</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Прискорення спавну мобів <span class="alm-lvl-pill">Lv.${mrLvl}/${MOB_SPAWN_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${mrMax ? `Максимум: <b>-60%</b> (50 сх.: ${formatDurationUk(curRespawnSec)}, 150 сх.: ${formatDurationUk(curOrgRespawnSec)})` : `Прискорення: <b>-${mrLvl}%</b> → <b>-${mrLvl + 1}%</b> (50 сх.: ${formatDurationUk(curRespawnSec)} → ${formatDurationUk(nextRespawnSec)})`}</div>
                            <div class="alm-hero-upg-cost">${mrMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(mdRespawnCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-mob-respawn-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpMobRespawn()" ${!mrMax && canAct90 && s.larp >= mdRespawnCost ? '' : 'disabled'}>
                            ${mrMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 110 СХОДИНКИ (ПРИБИРАЛЬНИК СМІТТЯ)
        // ------------------------------------------
        if (activeRoomStep === 110) {
            const canAct110 = canInteractWithRoom(110);
            const cleanerOn = s.cleanerActiveEndMs && now < s.cleanerActiveEndMs;
            const cleanerOnCd = s.cleanerCooldownEndMs && now < s.cleanerCooldownEndMs;

            const durMin = getCleanerDurationMinutes();
            const nextDurMin = getNextCleanerDurationMinutes();
            const durCost = getCleanerDurationUpgradeCost();

            let statusHtml = `<span style="color:#4ade80;font-weight:800;">✅ Прибиральник готовий до роботи!</span>`;
            let btnText = `🧹 Найняти прибиральника (${durMin} хв)`;
            let btnDisabled = !canAct110;

            if (cleanerOn) {
                const leftSec = Math.max(0, (s.cleanerActiveEndMs - now) / 1000);
                statusHtml = `<span style="color:#4ade80;font-weight:900;">🧹 Прибиральник працює у 30 кімнаті! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
                btnText = `🧹 Працює (${formatTimerMmSs(leftSec)})`;
                btnDisabled = true;
            } else if (cleanerOnCd) {
                const cdLeftSec = Math.max(0, (s.cleanerCooldownEndMs - now) / 1000);
                statusHtml = `<span style="color:#f59e0b;font-weight:800;">⏳ Відпочинок прибиральника: ${formatTimerMmSs(cdLeftSec)}</span>`;
                btnText = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
                btnDisabled = true;
            }

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">🧹 Кімната 110 сходинки — Автоприбиральник 30 кімнати</div>

                    <div class="alm-storm-hero-box ${canAct110 ? '' : 'dimmed'}" style="border-color:rgba(74,222,128,0.45);background:linear-gradient(145deg, rgba(20,83,45,0.45), rgba(15,23,42,0.92));">
                        <div style="font-size:2.6rem;margin-bottom:6px;">🧹🗑️✨</div>
                        <div style="font-size:0.92rem;color:#cbd5e1;margin-bottom:8px;line-height:1.4;">
                            Раз на <b>${CLEANER_COOLDOWN_HR} годин</b> ви можете найняти прибиральника на <b>${durMin} хв</b> — він автоматично викидатиме все сміття у <b>30 кімнаті</b> замість вас!
                        </div>
                        <div id="alm-cleaner-status-text" style="margin-bottom:10px;font-size:0.9rem;">${statusHtml}</div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                            <button id="alm-cleaner-activate-btn" class="alm-storm-launch-btn" style="background:linear-gradient(135deg,#22c55e,#16a34a);color:#052e16;" onclick="window.activateAuraLarpCleaner()" ${btnDisabled ? 'disabled' : ''}>
                                ${btnText}
                            </button>
                        </div>
                    </div>

                    <div class="alm-hero-upg-card emerald-theme ${canAct110 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⏱️</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Тривалість роботи прибиральника <span class="alm-lvl-pill">Lv.${s.cleanerDurationLvl || 0}</span></div>
                            <div class="alm-hero-upg-effect">Час роботи: <b>${durMin} хв</b> → <b>${nextDurMin} хв</b></div>
                            <div class="alm-hero-upg-cost">Ціна: <b>${formatLarpValue(durCost)}</b> ларп</div>
                        </div>
                        <button id="alm-cleaner-dur-btn" class="alm-hero-upg-btn" onclick="window.buyAuraLarpCleanerDuration()" ${canAct110 && s.larp >= durCost ? '' : 'disabled'}>
                            Покращити
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 120 СХОДИНКИ (БУРІННЯ ВНИЗ — КАМІНЬ ТА 4 ЗНАРЯДДЯ)
        // ------------------------------------------
        if (activeRoomStep === 120) {
            const canDrill = canInteractWithRoom(120);
            const stoneMult = getStoneMultiplier();
            const nextStoneMult = getNextStoneMultiplier();
            const stoneMultCost = getStoneMultUpgradeCost();

            const stoneLarpMult = getStoneLarpMultiplier();
            const nextStoneLarpMult = getNextStoneLarpMultiplier();
            const stoneLarpCost = getStoneLarpUpgradeCost();

            const d1Gain = DRILL1_BASE_STONE * stoneMult;
            const d1CdSec = getDrill1CooldownSec();
            const nextD1CdSec = getNextDrill1CooldownSec();
            const d1CdLvl = s.drill1CdLvl || 0;
            const d1CdMax = d1CdLvl >= DRILL1_CD_MAX_LVL;
            const d1CdCost = getDrill1CdUpgradeCost();
            const d1OnCd = s.drill1ReadyAtMs && now < s.drill1ReadyAtMs;
            const d1LeftSec = d1OnCd ? Math.max(0.1, (s.drill1ReadyAtMs - now) / 1000) : 0;

            const d2Gain = DRILL2_BASE_STONE * stoneMult;
            const d2CdMin = getDrill2CooldownMin();
            const nextD2CdMin = getNextDrill2CooldownMin();
            const d2CdLvl = s.drill2CdLvl || 0;
            const d2CdMax = d2CdLvl >= DRILL2_CD_MAX_LVL;
            const d2CdCost = getDrill2CdUpgradeCost();
            const d2OnCd = s.drill2Unlocked && s.drill2ReadyAtMs && now < s.drill2ReadyAtMs;
            const d2LeftSec = d2OnCd ? Math.max(0, (s.drill2ReadyAtMs - now) / 1000) : 0;
            const ownedDrill3 = Boolean(s.ownedCrafts && s.ownedCrafts.drillInstallation);
            const ownedDrill4 = Boolean(s.ownedCrafts && s.ownedCrafts.giantDeepDrill);
            const d3CdLvl = s.drill3CdLvl || 0;
            const d3CdMax = d3CdLvl >= DRILL34_CD_MAX_LVL;
            const d3CdMin = getDrill3CooldownMin();
            const nextD3CdMin = getNextDrill3CooldownMin();
            const d3CdCost = getDrill3CdUpgradeCost();
            const d4CdLvl = s.drill4CdLvl || 0;
            const d4CdMax = d4CdLvl >= DRILL34_CD_MAX_LVL;
            const d4CdHr = getDrill4CooldownHours();
            const nextD4CdHr = getNextDrill4CooldownHours();
            const d4CdCost = getDrill4CdUpgradeCost();
            const d3OnCd = Boolean(s.drill3ReadyAtMs && now < s.drill3ReadyAtMs);
            const d4OnCd = Boolean(s.drill4ReadyAtMs && now < s.drill4ReadyAtMs);
            const d3LeftSec = d3OnCd ? Math.max(0, (s.drill3ReadyAtMs - now) / 1000) : 0;
            const d4LeftSec = d4OnCd ? Math.max(0, (s.drill4ReadyAtMs - now) / 1000) : 0;

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-room-split-grid ${canDrill ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>🪨 Камінь: <b id="alm-stone-balance" style="color:#d6d3d1;">${formatStoneValue(s.stone)}</b></span>
                            <span>Видобуто всього: <b id="alm-stone-total" style="color:#a8a29e;">${formatStoneValue(s.totalStone)}</b></span>
                        </div>
                        <div id="alm-drill-zone" class="alm-drill-zone ${canDrill ? '' : 'disabled-zone'}">
                            <div class="alm-zone-counter">⬇️ Глибина: <b id="alm-drill-depth-val">${formatWholeNumber(s.drillDepthMeters || 0)} м</b></div>
                            <div class="alm-snow-hint" style="position:relative;top:0;left:0;transform:none;width:100%;margin-bottom:8px;">
                                ${canDrill ? 'Оберіть знаряддя для буріння шахти вниз!' : 'Підійдіть на 120 сходинку для буріння'}
                            </div>

                            <div class="alm-drill-tools-grid">
                                <div class="alm-drill-tool-card">
                                    <div class="alm-drill-tool-top">
                                        <span class="alm-drill-tool-icon">⛏️</span>
                                        <div>
                                            <div class="alm-drill-tool-title">1. Ручне кайло</div>
                                            <div class="alm-drill-tool-sub">+${formatStoneValue(d1Gain)} 🪨 • КД: ${d1CdSec} сек</div>
                                        </div>
                                    </div>
                                    <button id="alm-drill-tool-1-btn" class="alm-drill-action-btn"
                                            onclick="window.useAuraLarpDrillTool(1)"
                                            ${canDrill && !d1OnCd ? '' : 'disabled'}>
                                        <span id="alm-drill-tool-1-status">${d1OnCd ? `⏳ ${d1LeftSec.toFixed(1)} сек` : (canDrill ? '⛏️ БУРИТИ' : '🚶 Підійдіть на 120 сх.')}</span>
                                    </button>
                                </div>

                                <div class="alm-drill-tool-card ${s.drill2Unlocked ? '' : 'locked-tool'}">
                                    <div class="alm-drill-tool-top">
                                        <span class="alm-drill-tool-icon">🛠️</span>
                                        <div>
                                            <div class="alm-drill-tool-title">2. Відбійний молоток</div>
                                            <div class="alm-drill-tool-sub">+${formatStoneValue(d2Gain)} 🪨 • КД: ${d2CdMin} хв</div>
                                        </div>
                                    </div>
                                    ${s.drill2Unlocked ? `
                                        <button id="alm-drill-tool-2-btn" class="alm-drill-action-btn"
                                                onclick="window.useAuraLarpDrillTool(2)"
                                                ${canDrill && !d2OnCd ? '' : 'disabled'}>
                                            <span id="alm-drill-tool-2-status">${d2OnCd ? `⏳ ${formatTimerMmSs(d2LeftSec)}` : (canDrill ? '🛠️ БУРИТИ' : '🚶 Підійдіть на 120 сх.')}</span>
                                        </button>
                                    ` : `
                                        <button id="alm-drill-tool-2-btn" class="alm-drill-action-btn unlock-btn"
                                                onclick="window.unlockAuraLarpDrill2()"
                                                ${canDrill && s.stone >= DRILL2_UNLOCK_STONE ? '' : 'disabled'}>
                                            <span id="alm-drill-tool-2-status">🪨 Купити: ${formatStoneValue(DRILL2_UNLOCK_STONE)} каміння</span>
                                        </button>
                                    `}
                                </div>

                                <div class="alm-drill-tool-card ${ownedDrill3 ? '' : 'locked-tool'}">
                                    <div class="alm-drill-tool-top"><span class="alm-drill-tool-icon">🚜</span><div><div class="alm-drill-tool-title">3. Бурова установка</div><div class="alm-drill-tool-sub">+${formatStoneValue(2000 * stoneMult)} 🪨 • КД: 40 хв</div></div></div>
                                    ${ownedDrill3 ? `<button id="alm-drill-tool-3-btn" class="alm-drill-action-btn" onclick="window.useAuraLarpDrillTool(3)" ${canDrill && !d3OnCd ? '' : 'disabled'}><span id="alm-drill-tool-3-status">${d3OnCd ? `⏳ ${formatTimerMmSs(d3LeftSec)}` : '🚜 БУРИТИ'}</span></button>` : '<div class="alm-drill-locked-tag">🔒 Виготовте у кімнаті 180</div>'}
                                </div>

                                <div class="alm-drill-tool-card ${ownedDrill4 ? '' : 'locked-tool'}">
                                    <div class="alm-drill-tool-top"><span class="alm-drill-tool-icon">🧨</span><div><div class="alm-drill-tool-title">4. Глибинний бур-гігант</div><div class="alm-drill-tool-sub">+${formatStoneValue(5000 * stoneMult)} 🪨 • КД: 4 год</div></div></div>
                                    ${ownedDrill4 ? `<button id="alm-drill-tool-4-btn" class="alm-drill-action-btn" onclick="window.useAuraLarpDrillTool(4)" ${canDrill && !d4OnCd ? '' : 'disabled'}><span id="alm-drill-tool-4-status">${d4OnCd ? `⏳ ${formatTimerMmSs(d4LeftSec)}` : '🧨 БУРИТИ'}</span></button>` : '<div class="alm-drill-locked-tag">🔒 Виготовте у кімнаті 180</div>'}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🪨 Прокачки буріння</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x2 Камінь <span class="alm-lvl-pill">Lv.${s.stoneMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Видобуток: x${stoneMult} → x${nextStoneMult}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatStoneValue(stoneMultCost)} 🪨</div>
                                    </div>
                                    <button id="alm-stone-upg-mult-btn" class="alm-compact-upg-btn stone"
                                            onclick="window.buyAuraLarpStoneMult()"
                                            ${canDrill && s.stone >= stoneMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.2 Ларпи <span class="alm-lvl-pill">Lv.${s.stoneLarpMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(stoneLarpMult)} → x${formatMultValue(nextStoneLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatStoneValue(stoneLarpCost)} 🪨</div>
                                    </div>
                                    <button id="alm-stone-upg-larp-btn" class="alm-compact-upg-btn stone"
                                            onclick="window.buyAuraLarpStoneLarp()"
                                            ${canDrill && s.stone >= stoneLarpCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">КД 1-го знаряддя <span class="alm-lvl-pill">Lv.${d1CdLvl}/${DRILL1_CD_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${d1CdMax ? 'Мінімум: 2.0 сек' : `КД: ${d1CdSec}с → ${nextD1CdSec}с`}</div>
                                        <div class="alm-compact-upg-cost">${d1CdMax ? 'МАКС' : `Ціна: ${formatLarpValue(d1CdCost)} ларп`}</div>
                                    </div>
                                    <button id="alm-drill1-cd-btn" class="alm-compact-upg-btn"
                                            onclick="window.buyAuraLarpDrill1Cd()"
                                            ${!d1CdMax && canDrill && s.larp >= d1CdCost ? '' : 'disabled'}>${d1CdMax ? '✓' : '+'}</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">КД 2-го знаряддя <span class="alm-lvl-pill">Lv.${d2CdLvl}/${DRILL2_CD_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${!s.drill2Unlocked ? 'Спочатку купіть 2-ге знаряддя' : (d2CdMax ? 'Мінімум: 4.0 хв' : `КД: ${d2CdMin} хв → ${nextD2CdMin} хв`)}</div>
                                        <div class="alm-compact-upg-cost">${!s.drill2Unlocked ? 'ЗАКРИТО' : (d2CdMax ? 'МАКС' : `Ціна: ${formatLarpValue(d2CdCost)} ларп`)}</div>
                                    </div>
                                    <button id="alm-drill2-cd-btn" class="alm-compact-upg-btn"
                                            onclick="window.buyAuraLarpDrill2Cd()"
                                            ${s.drill2Unlocked && !d2CdMax && canDrill && s.larp >= d2CdCost ? '' : 'disabled'}>${d2CdMax ? '✓' : '+'}</button>
                                </div>

                                ${ownedDrill3 ? `
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">КД 3-го знаряддя <span class="alm-lvl-pill">Lv.${d3CdLvl}/${DRILL34_CD_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${d3CdMax ? 'Мінімум: 20 хв (-50%)' : `КД: ${d3CdMin} хв → ${nextD3CdMin} хв (-2.5% за рівень)`}</div>
                                        <div class="alm-compact-upg-cost">${d3CdMax ? 'МАКС' : `Ціна: ${formatLarpValue(d3CdCost)} ларп`}</div>
                                    </div>
                                    <button id="alm-drill3-cd-btn" class="alm-compact-upg-btn" onclick="window.buyAuraLarpDrill3Cd()" ${!d3CdMax && canDrill && s.larp >= d3CdCost ? '' : 'disabled'}>${d3CdMax ? '✓' : '+'}</button>
                                </div>` : ''}

                                ${ownedDrill4 ? `
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">КД 4-го знаряддя <span class="alm-lvl-pill">Lv.${d4CdLvl}/${DRILL34_CD_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${d4CdMax ? 'Мінімум: 2 год (-50%)' : `КД: ${d4CdHr} год → ${nextD4CdHr} год (-2.5% за рівень)`}</div>
                                        <div class="alm-compact-upg-cost">${d4CdMax ? 'МАКС' : `Ціна: ${formatLarpValue(d4CdCost)} ларп`}</div>
                                    </div>
                                    <button id="alm-drill4-cd-btn" class="alm-compact-upg-btn" onclick="window.buyAuraLarpDrill4Cd()" ${!d4CdMax && canDrill && s.larp >= d4CdCost ? '' : 'disabled'}>${d4CdMax ? '✓' : '+'}</button>
                                </div>` : ''}
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по видобутому каменю</div>
                            <div id="alm-stone-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 130 СХОДИНКИ (ТЕЛЕПОРТЕР)
        // ------------------------------------------
        if (activeRoomStep === 130) {
            const canAct130 = canInteractWithRoom(130);
            const tpActive = s.teleportActiveEndMs && now < s.teleportActiveEndMs;
            const tpOnCd = s.teleportCooldownEndMs && now < s.teleportCooldownEndMs;

            const durMin = getTeleportDurationMinutes();
            const nextDurMin = getNextTeleportDurationMinutes();
            const durCost = getTeleportDurationUpgradeCost();

            const cdLvl = s.teleportCooldownLvl || 0;
            const cdMax = cdLvl >= TELEPORT_COOLDOWN_MAX_LVL;
            const cdHr = getTeleportCooldownHours();
            const nextCdHr = getNextTeleportCooldownHours();
            const cdCost = getTeleportCooldownUpgradeCost();

            const trLvl = s.teleportTravelLvl || 0;
            const trMax = trLvl >= TELEPORT_TRAVEL_MAX_LVL;
            const trSec = getTeleportTravelSeconds();
            const nextTrSec = getNextTeleportTravelSeconds();
            const trCost = getTeleportTravelUpgradeCost();

            let statusHtml = `<span style="color:#4ade80;font-weight:800;">✅ Телепортер готовий до запуску!</span>`;
            let btnText = `🌀 Активувати телепортер (${durMin} хв)`;
            let btnDisabled = !canAct130;

            if (tpActive) {
                const leftSec = Math.max(0, (s.teleportActiveEndMs - now) / 1000);
                statusHtml = `<span style="color:#c084fc;font-weight:900;">🌀 Телепортер активний! Залишилось: ${formatTimerMmSs(leftSec)}</span>`;
                btnText = `🌀 Телепортер активний (${formatTimerMmSs(leftSec)})`;
                btnDisabled = true;
            } else if (tpOnCd) {
                const cdLeftSec = Math.max(0, (s.teleportCooldownEndMs - now) / 1000);
                statusHtml = `<span style="color:#f59e0b;font-weight:800;">⏳ Перезарядка телепортера: ${formatTimerMmSs(cdLeftSec)}</span>`;
                btnText = `⏳ Перезарядка (${formatTimerMmSs(cdLeftSec)})`;
                btnDisabled = true;
            }

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-centered-room-section">
                    <div class="alm-section-heading">🌀 Кімната 130 сходинки — Портальний телепортер</div>

                    <div class="alm-storm-hero-box ${canAct130 ? '' : 'dimmed'}" style="border-color:rgba(192,132,252,0.5);background:linear-gradient(145deg, rgba(88,28,135,0.48), rgba(15,23,42,0.92));">
                        <div style="font-size:2.6rem;margin-bottom:6px;">🌀✨🚪</div>
                        <div style="font-size:0.92rem;color:#e2e8f0;margin-bottom:8px;line-height:1.4;">
                            Активуйте телепортер на <b>${durMin} хв</b>, щоб телепортуватись у будь-яку відкриту кімнату всього за <b>${trSec} сек</b>!
                        </div>
                        <div id="alm-teleport-status-text" style="margin-bottom:10px;font-size:0.9rem;">${statusHtml}</div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                            <button id="alm-teleport-activate-btn" class="alm-storm-launch-btn" style="background:linear-gradient(135deg,#c084fc,#9333ea);color:#fff;" onclick="window.activateAuraLarpTeleporter()" ${btnDisabled ? 'disabled' : ''}>
                                ${btnText}
                            </button>
                        </div>
                    </div>

                    <div class="alm-hero-upg-card purple-theme ${canAct130 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⏱️</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Час дії телепортера <span class="alm-lvl-pill">Lv.${s.teleportDurationLvl || 0}</span></div>
                            <div class="alm-hero-upg-effect">Тривалість: <b>${durMin} хв</b> → <b>${nextDurMin} хв</b></div>
                            <div class="alm-hero-upg-cost">Ціна: <b>${formatLarpValue(durCost)}</b> ларп</div>
                        </div>
                        <button id="alm-tp-dur-btn" class="alm-hero-upg-btn purple" onclick="window.buyAuraLarpTeleportDuration()" ${canAct130 && s.larp >= durCost ? '' : 'disabled'}>
                            Покращити
                        </button>
                    </div>

                    <div class="alm-hero-upg-card purple-theme ${canAct130 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">🔄</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Перезарядка телепортера <span class="alm-lvl-pill">Lv.${cdLvl}/${TELEPORT_COOLDOWN_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${cdMax ? `Мінімум: <b>6.0 год</b>` : `Кулдаун: <b>${cdHr} год</b> → <b>${nextCdHr} год</b>`}</div>
                            <div class="alm-hero-upg-cost">${cdMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(cdCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-tp-cd-btn" class="alm-hero-upg-btn purple" onclick="window.buyAuraLarpTeleportCooldown()" ${!cdMax && canAct130 && s.larp >= cdCost ? '' : 'disabled'}>
                            ${cdMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>

                    <div class="alm-hero-upg-card purple-theme ${canAct130 ? '' : 'dimmed'}">
                        <div class="alm-hero-upg-icon">⚡</div>
                        <div class="alm-hero-upg-body">
                            <div class="alm-hero-upg-title">Швидкість телепортації <span class="alm-lvl-pill">Lv.${trLvl}/${TELEPORT_TRAVEL_MAX_LVL}</span></div>
                            <div class="alm-hero-upg-effect">${trMax ? `Мінімум: <b>2 сек</b>` : `Час переміщення: <b>${trSec} сек</b> → <b>${nextTrSec} сек</b>`}</div>
                            <div class="alm-hero-upg-cost">${trMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(trCost)}</b> ларп`}</div>
                        </div>
                        <button id="alm-tp-travel-btn" class="alm-hero-upg-btn purple" onclick="window.buyAuraLarpTeleportTravel()" ${!trMax && canAct130 && s.larp >= trCost ? '' : 'disabled'}>
                            ${trMax ? 'МАКС' : 'Покращити'}
                        </button>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 140 СХОДИНКИ (ВОГНЯНІ СНІЖИНКИ ТА ОБМІН)
        // ------------------------------------------
        if (activeRoomStep === 140) {
            const canAct140 = canInteractWithRoom(140);
            const preview = getSnowExchangePreview();
            const canExchange = canAct140 && preview.snowToSpend > 0 && preview.gainedFireSnow > 0;
            const gainPreviewStr = preview.gainedFireSnow >= 1 ? formatMultValue(preview.gainedFireSnow) : preview.gainedFireSnow.toFixed(2);

            const fMult = getFireSnowMultiplier();
            const nextFMult = getNextFireSnowMultiplier();
            const fMultCost = getFireSnowMultUpgradeCost();

            const fSnowBoost = getFireSnowSnowBoostMultiplier();
            const nextFSnowBoost = getNextFireSnowSnowBoostMultiplier();
            const fSnowBoostCost = getFireSnowSnowBoostUpgradeCost();

            const fLarpMult = getFireSnowLarpMultiplier();
            const nextFLarpMult = getNextFireSnowLarpMultiplier();
            const fLarpCost = getFireSnowLarpUpgradeCost();

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-room-split-grid ${canAct140 ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar">
                            <span>🔥❄️ Вогняні: <b id="alm-firesnow-balance" style="color:#fb7185;">${formatFireSnowValue(s.fireSnow)}</b></span>
                            <span>Зібрано всього: <b id="alm-firesnow-total" style="color:#fda4af;">${formatFireSnowValue(s.totalFireSnow)}</b></span>
                        </div>
                        <div id="alm-firesnow-exchange-box" class="alm-storm-hero-box ${canAct140 ? '' : 'dimmed'}" style="border-color:rgba(251,113,133,0.55);background:linear-gradient(145deg, rgba(136,19,55,0.45), rgba(15,23,42,0.94));min-height:240px;display:flex;flex-direction:column;justify-content:center;align-items:center;">
                            <div style="font-size:2.8rem;margin-bottom:8px;">❄️ ➡️ 🔥❄️</div>
                            <div style="font-size:0.9rem;color:#fecdd3;font-weight:800;margin-bottom:4px;">
                                Курс обміну: <b>100,000 ❄️</b> = <b>${fMult} 🔥❄️</b> (x${fMult})
                            </div>
                            <div style="font-size:0.82rem;color:#cbd5e1;margin-bottom:12px;">
                                Ваші сніжинки: <b id="alm-firesnow-snow-available" style="color:#38bdf8;">${formatSnowValue(s.snow)}</b> ❄️ (10% = <b>${formatSnowValue(preview.snowToSpend)}</b> ❄️)
                            </div>
                            <button id="alm-firesnow-exchange-btn" class="alm-storm-launch-btn" style="background:linear-gradient(135deg,#fb7185,#e11d48);color:#fff;width:100%;" onclick="window.exchangeSnowForFireSnow()" ${canExchange ? '' : 'disabled'}>
                                🔥 Обміняти 10% (-${formatSnowValue(preview.snowToSpend)} ❄️) → +${gainPreviewStr} 🔥❄️
                            </button>
                        </div>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🔥❄️ Прокачки за вогняні сніжинки</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x2 Вогняні сніжинки <span class="alm-lvl-pill">Lv.${s.fireSnowMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">При обміні: x${fMult} → x${nextFMult}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatFireSnowValue(fMultCost)} 🔥❄️</div>
                                    </div>
                                    <button id="alm-firesnow-upg-mult-btn" class="alm-compact-upg-btn fire"
                                            onclick="window.buyAuraLarpFireSnowMult()"
                                            ${canAct140 && s.fireSnow >= fMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.1 Сніжинки (20 сх.) <span class="alm-lvl-pill">Lv.${s.fireSnowSnowBoostLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Множник: x${formatMultValue(fSnowBoost)} → x${formatMultValue(nextFSnowBoost)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatFireSnowValue(fSnowBoostCost)} 🔥❄️</div>
                                    </div>
                                    <button id="alm-firesnow-upg-snow-btn" class="alm-compact-upg-btn fire"
                                            onclick="window.buyAuraLarpFireSnowSnowBoost()"
                                            ${canAct140 && s.fireSnow >= fSnowBoostCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.1 Ларпи <span class="alm-lvl-pill">Lv.${s.fireSnowLarpLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(fLarpMult)} → x${formatMultValue(nextFLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatFireSnowValue(fLarpCost)} 🔥❄️</div>
                                    </div>
                                    <button id="alm-firesnow-upg-larp-btn" class="alm-compact-upg-btn fire"
                                            onclick="window.buyAuraLarpFireSnowLarp()"
                                            ${canAct140 && s.fireSnow >= fLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по вогняних сніжинках</div>
                            <div id="alm-firesnow-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 150 СХОДИНКИ (БОС ОРАНГУТАНГ)
        // ------------------------------------------
        if (activeRoomStep === 150) {
            const canFight150 = canInteractWithRoom(150);
            const isRespawning = Boolean(s.orangutanRespawnEndMs && now < s.orangutanRespawnEndMs);
            const respawnLeftSec = isRespawning ? Math.max(0, (s.orangutanRespawnEndMs - now) / 1000) : 0;

            const clickDmg = getChickenClickDamage(); // Шкода як прокачано у 90 кімнаті
            const respawnDur = getOrangutanRespawnDurationSec();
            const hpPct = Math.max(0, Math.min(100, (s.orangutanHp / ORANGUTAN_MAX_HP) * 100));
            const headDrop = Math.round(1 * getOrangutanHeadMultiplier());

            const bombCost = getOrangutanBombCost();
            const nextBombCost = getNextOrangutanBombCost();
            const bombDmg = getOrangutanBombDamage();
            const bombOnCd = Boolean(s.orangutanBombCooldownEndMs && now < s.orangutanBombCooldownEndMs);
            const bombCdLeftSec = bombOnCd ? Math.max(0, (s.orangutanBombCooldownEndMs - now) / 1000) : 0;
            const canThrowBomb = canFight150 && !isRespawning && s.orangutanHp > 0 && !bombOnCd && s.fireSnow >= bombCost;

            const hMult = getOrangutanHeadMultiplier();
            const nextHMult = getNextOrangutanHeadMultiplier();
            const hMultCost = getOrangutanHeadMultUpgradeCost();

            const bLvl = s.orangutanBombCostLvl || 0;
            const bMax = bLvl >= ORANGUTAN_BOMB_MAX_LVL;
            const bCostUpg = getOrangutanBombCostUpgradeCost();

            const oLarpMult = getOrangutanLarpMultiplier();
            const nextOLarpMult = getNextOrangutanLarpMultiplier();
            const oLarpCost = getOrangutanLarpUpgradeCost();

            let targetBtnsHtml = '';
            if (!isRespawning && s.orangutanHp > 0) {
                activeOrangutanButtons.forEach(btn => {
                    targetBtnsHtml += `
                        <button class="alm-orangutan-target-btn" data-org-btn-id="${btn.id}"
                                style="left:${btn.xPct}%; top:${btn.yPct}%;"
                                onclick="event.stopPropagation(); window.hitAuraLarpOrangutanBtn(${btn.id}, event)"
                                ${canFight150 ? '' : 'disabled'}>
                            👊 Удар!
                        </button>
                    `;
                });
            }

            return `
                ${selectorHtml}
                ${accessBannerHtml}
                <div class="alm-room-split-grid ${canFight150 ? '' : 'dimmed'}">
                    <div class="alm-room-left-col">
                        <div class="alm-zone-topbar" style="flex-wrap:wrap;gap:6px;">
                            <span>🦧 Голови: <b id="alm-orangutan-heads-balance" style="color:#f59e0b;">${formatOrangutanHeadValue(s.orangutanHeads)}</b> (всього: <b id="alm-orangutan-heads-total">${formatOrangutanHeadValue(s.totalOrangutanHeads)}</b>)</span>
                            <span>🔥❄️ Вогн. сніжинки: <b id="alm-orangutan-firesnow-balance" style="color:#fb7185;">${formatFireSnowValue(s.fireSnow)}</b></span>
                        </div>
                        <div id="alm-orangutan-arena" class="alm-chicken-arena alm-orangutan-arena ${canFight150 ? '' : 'disabled-zone'}">
                            <div class="alm-chicken-hp-wrap">
                                <div class="alm-chicken-hp-bar">
                                    <div id="alm-orangutan-hp-fill" class="alm-chicken-hp-fill" style="width:${hpPct}%;background:linear-gradient(90deg,#d97706,#f59e0b);"></div>
                                    <div id="alm-orangutan-hp-text" class="alm-chicken-hp-text">${formatWholeNumber(Math.ceil(s.orangutanHp))} / ${formatWholeNumber(ORANGUTAN_MAX_HP)} HP</div>
                                </div>
                            </div>

                            ${isRespawning ? `
                                <div class="alm-chicken-respawn-box" style="border-color:rgba(245,158,11,0.45);">
                                    <div style="font-size:2.4rem;margin-bottom:6px;">🌴</div>
                                    <div style="font-weight:900;color:#f59e0b;font-size:0.95rem;">Орангутанг повернеться через:</div>
                                    <div id="alm-orangutan-respawn-timer" style="font-size:1.2rem;font-weight:900;color:#fff;margin-top:4px;">${formatDurationUk(respawnLeftSec)}</div>
                                </div>
                            ` : `
                                <div id="alm-orangutan-boss-visual" class="alm-chicken-mob-btn orangutan-boss" onclick="window.onAuraLarpOrangutanDirectClick()">
                                    <div class="alm-chicken-sprite">🦧</div>
                                    <div style="font-weight:900;font-size:0.95rem;color:#fff;margin-top:2px;">${ORANGUTAN_MOB_NAME}</div>
                                    <div style="font-size:0.72rem;color:#fde68a;font-weight:800;">Кнопка: -${clickDmg} HP • Дроп: +${formatOrangutanHeadValue(headDrop)} 🦧</div>
                                </div>
                                ${targetBtnsHtml}
                            `}

                            <div class="alm-zone-bottom-pill">⏱️ Респавн: ${formatDurationUk(respawnDur)} • Кнопки кожні 2 сек</div>
                        </div>

                        <button id="alm-orangutan-bomb-btn" class="alm-bomb-launch-btn" onclick="window.throwOrangutanBomb()" ${canThrowBomb ? '' : 'disabled'}>
                            ${bombOnCd
                                ? `💣 Бомба: КД ${formatTimerMmSs(bombCdLeftSec)}`
                                : `💣 Кинути бомбу (-${formatWholeNumber(bombDmg)} HP) • ${bombCost} 🔥❄️`}
                        </button>
                    </div>

                    <div class="alm-room-right-col">
                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🦧 Прокачки за голови орангутанга</div>
                            <div class="alm-compact-upg-list">
                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x2 Голова орангутанга <span class="alm-lvl-pill">Lv.${s.orangutanHeadMultLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Дроп: x${hMult} → x${nextHMult}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatOrangutanHeadValue(hMultCost)} 🦧</div>
                                    </div>
                                    <button id="alm-orangutan-upg-mult-btn" class="alm-compact-upg-btn amber"
                                            onclick="window.buyAuraLarpOrangutanHeadMult()"
                                            ${canFight150 && s.orangutanHeads >= hMultCost ? '' : 'disabled'}>+</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">Ціна бомби -25 🔥❄️ <span class="alm-lvl-pill">Lv.${bLvl}/${ORANGUTAN_BOMB_MAX_LVL}</span></div>
                                        <div class="alm-compact-upg-desc">${bMax ? `Мінімум: 100 🔥❄️` : `Бомба: ${bombCost} → ${nextBombCost} 🔥❄️`}</div>
                                        <div class="alm-compact-upg-cost">${bMax ? 'МАКС' : `Ціна: ${formatOrangutanHeadValue(bCostUpg)} 🦧`}</div>
                                    </div>
                                    <button id="alm-orangutan-upg-bomb-btn" class="alm-compact-upg-btn amber"
                                            onclick="window.buyAuraLarpOrangutanBombCost()"
                                            ${!bMax && canFight150 && s.orangutanHeads >= bCostUpg ? '' : 'disabled'}>${bMax ? '✓' : '+'}</button>
                                </div>

                                <div class="alm-compact-upg-card">
                                    <div class="alm-compact-upg-info">
                                        <div class="alm-compact-upg-name">x1.2 Ларпи <span class="alm-lvl-pill">Lv.${s.orangutanLarpLvl || 0}</span></div>
                                        <div class="alm-compact-upg-desc">Бонус: x${formatMultValue(oLarpMult)} → x${formatMultValue(nextOLarpMult)}</div>
                                        <div class="alm-compact-upg-cost">Ціна: ${formatOrangutanHeadValue(oLarpCost)} 🦧</div>
                                    </div>
                                    <button id="alm-orangutan-upg-larp-btn" class="alm-compact-upg-btn amber"
                                            onclick="window.buyAuraLarpOrangutanLarp()"
                                            ${canFight150 && s.orangutanHeads >= oLarpCost ? '' : 'disabled'}>+</button>
                                </div>
                            </div>
                        </div>

                        <div class="alm-side-panel-box">
                            <div class="alm-side-panel-title">🏆 Топ по головах орангутанга</div>
                            <div id="alm-orangutan-lb-list" class="alm-snow-lb-list">
                                <div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // ------------------------------------------
        // ВМІСТ КІМНАТИ 160 СХОДИНКИ (КОГУТ ТА ЗОЛОТИЙ КОГУТ ДЛЯ 50 КІМНАТИ)
        // ------------------------------------------
        const canAct160 = canInteractWithRoom(160);

        const rLvl = s.roosterChanceLvl || 0;
        const rMax = rLvl >= ROOSTER_CHANCE_MAX_LVL;
        const rPct = getRoosterChancePct();
        const nextRPct = Math.min(100, rPct + 1);
        const rCost = getRoosterChanceUpgradeCost();

        const grLvl = s.goldenRoosterChanceLvl || 0;
        const grMax = grLvl >= GOLDEN_ROOSTER_CHANCE_MAX_LVL;
        const grPct = getGoldenRoosterChancePct();
        const nextGrPct = Math.min(100, grPct + 1);
        const grCost = getGoldenRoosterChanceUpgradeCost();
        const roostersKilled = s.roostersKilled || 0;
        const hasKilledEnoughRoosters = roostersKilled >= GOLDEN_ROOSTER_REQUIRED_KILLS;
        const effectiveGoldenPct = Number(((rPct / 100) * (grPct / 100) * 100).toFixed(2));

        return `
            ${selectorHtml}
            ${accessBannerHtml}
            <div class="alm-centered-room-section">
                <div class="alm-section-heading">🐓 Кімната 160 сходинки — Когути для 50 кімнати</div>

                <div class="alm-hero-upg-card crimson-theme ${canAct160 ? '' : 'dimmed'}">
                    <div class="alm-hero-upg-icon">🐓</div>
                    <div class="alm-hero-upg-body">
                        <div class="alm-hero-upg-title">Шанс появи Когута на 50 сх. <span class="alm-lvl-pill">Lv.${rLvl}/${ROOSTER_CHANCE_MAX_LVL}</span></div>
                        <div class="alm-hero-upg-effect">
                            ${rMax ? `Максимум: <b>100%</b>` : `Шанс: <b>${rPct}%</b> → <b>${nextRPct}%</b>`} (100,000 HP, <b>x25 пір'я</b>)
                        </div>
                        <div class="alm-hero-upg-cost">${rMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(rCost)}</b> ларп`}</div>
                    </div>
                    <button id="alm-rooster-chance-btn" class="alm-hero-upg-btn crimson" onclick="window.buyAuraLarpRoosterChance()" ${!rMax && canAct160 && s.larp >= rCost ? '' : 'disabled'}>
                        ${rMax ? 'МАКС' : 'Покращити'}
                    </button>
                </div>

                <div class="alm-hero-upg-card gold-theme ${canAct160 && hasKilledEnoughRoosters ? '' : 'dimmed'}">
                    <div class="alm-hero-upg-icon">🐓✨</div>
                    <div class="alm-hero-upg-body">
                        <div class="alm-hero-upg-title">Шанс Золотого Когута <span class="alm-lvl-pill">Lv.${grLvl}/${GOLDEN_ROOSTER_CHANCE_MAX_LVL}</span></div>
                        <div class="alm-hero-upg-effect">
                            ${grMax ? `Максимум: <b>100% від Когута</b>` : `Від Когута: <b>${grPct}%</b> → <b>${nextGrPct}%</b>`} (заг. шанс: <b>${effectiveGoldenPct}%</b>, <b>x250 пір'я</b>)
                        </div>
                        ${!hasKilledEnoughRoosters
                            ? `<div style="color:#f87171;font-size:0.78rem;font-weight:800;margin-top:2px;">🔒 Умова: Вбити ${GOLDEN_ROOSTER_REQUIRED_KILLS} когута на 50 сх. (${roostersKilled}/${GOLDEN_ROOSTER_REQUIRED_KILLS})</div>`
                            : `<div style="color:#4ade80;font-size:0.76rem;font-weight:700;margin-top:2px;">✅ Вбито когутів: ${roostersKilled}</div>`
                        }
                        <div class="alm-hero-upg-cost">${grMax ? 'МАКС' : `Ціна: <b>${formatLarpValue(grCost)}</b> ларп`}</div>
                    </div>
                    <button id="alm-golden-rooster-chance-btn" class="alm-hero-upg-btn gold" onclick="window.buyAuraLarpGoldenRoosterChance()" ${!grMax && hasKilledEnoughRoosters && canAct160 && s.larp >= grCost ? '' : 'disabled'}>
                        ${grMax ? 'МАКС' : 'Покращити'}
                    </button>
                </div>
            </div>
        `;
    }

    function renderMultipliersTabHtml() {
        const s = initAuraLarpMonsterState();
        const stairMult = getStairMultiplier();
        const roomMult = getRoomLarpMultiplier();
        const snowLarpMult = getSnowLarpMultiplier();
        const trashLarpMult = getTrashLarpMultiplier();
        const featherLarpMult = getFeatherLarpMultiplier();
        const mergeLarpMult = getMergeLarpMultiplier();
        const stoneLarpMult = getStoneLarpMultiplier();
        const fireSnowLarpMult = getFireSnowLarpMultiplier();
        const orangutanLarpMult = getOrangutanLarpMultiplier();
        const titleMult = getActiveTitleMultiplier();
        const magicLarpMult = getMagicLarpMultiplier();
        const fishLarpMult = getFishLarpMultiplier();
        const achievementMult = getAchievementBonusMultiplier();
        const totalMult = getTotalLarpMultiplier();
        const totalIncome = getLarpPerSecond();
        const offlinePct = getOfflineLarpPercent();

        return `
            <div class="alm-mult-total-card">
                <div style="font-size:0.85rem;color:#94a3b8;font-weight:700;">ЗАГАЛЬНИЙ МНОЖНИК ЛАРПІВ</div>
                <div class="alm-mult-total-value">x${formatMultValue(totalMult)}</div>
                <div style="font-size:0.92rem;color:#4ade80;font-weight:800;margin-top:4px;">
                    Поточний дохід: ${formatLarpRate(totalIncome)} ларп/сек
                </div>
                <div style="font-size:0.8rem;color:#cbd5e1;margin-top:4px;">
                    🌙 Офлайн-дохід (від ${getHighestUnlockedStepNumber()} сх.): <b>${offlinePct}%</b> (${formatLarpRate(getHighestStepLarpPerSecond() * (offlinePct / 100))} ларп/сек)
                </div>
            </div>

            <div class="alm-mult-list">
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🪜 Поточна сходинка (${s.currentStep} / ${MAX_STEP})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(stairMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🚪 Прокачка кімнати 10 сх. (Рівень ${s.roomMultLvl})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(roomMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">❄️ Прокачка сніжинок 20 сх. (Рівень ${s.snowLarpMultLvl})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(snowLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🗑️ Прокачка сміття 30 сх. (Рівень ${s.trashLarpMultLvl})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(trashLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🪶 Прокачка пір'я 50 сх. (Рівень ${s.featherLarpMultLvl || 0})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(featherLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">💊 Прокачка вітамінів 70 сх. (Рівень ${s.mergeLarpMultLvl || 0})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(mergeLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🪨 Прокачка каменю 120 сх. (Рівень ${s.stoneLarpMultLvl || 0})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(stoneLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🔥❄️ Прокачка вогн. сніжинок 140 сх. (Рівень ${s.fireSnowLarpLvl || 0})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(fireSnowLarpMult)}</div>
                </div>
                <div class="alm-mult-item">
                    <div class="alm-mult-item-name">🦧 Прокачка голів орангутанга 150 сх. (Рівень ${s.orangutanLarpLvl || 0})</div>
                    <div class="alm-mult-item-val">x${formatMultValue(orangutanLarpMult)}</div>
                </div>
                <div class="alm-mult-item"><div class="alm-mult-item-name">🎖️ Активний титул</div><div class="alm-mult-item-val">x${formatMultValue(titleMult)}</div></div>
                <div class="alm-mult-item"><div class="alm-mult-item-name">✨ Магія (кімната 190)</div><div class="alm-mult-item-val">x${formatMultValue(magicLarpMult)}</div></div>
                <div class="alm-mult-item"><div class="alm-mult-item-name">🐟 Риболовля (кімната 220)</div><div class="alm-mult-item-val">x${formatMultValue(fishLarpMult)}</div></div>
                <div class="alm-mult-item"><div class="alm-mult-item-name">🏆 Досягнення (кімната 210)</div><div class="alm-mult-item-val">x${formatMultValue(achievementMult)}</div></div>
            </div>
        `;
    }

    function renderLeaderboardTabHtml() {
        return `
            <div class="alm-lb-subtabs">
                <button class="alm-lb-tab-btn ${activeLeaderboardType === 'highestStep' ? 'active' : ''}"
                        onclick="window.switchAuraLarpLeaderboardType('highestStep')">
                    🪜 Сходинка
                </button>
                <button class="alm-lb-tab-btn ${activeLeaderboardType === 'larpPerSec' ? 'active' : ''}"
                        onclick="window.switchAuraLarpLeaderboardType('larpPerSec')">
                    ⚡ Дохід/сек
                </button>
                <button class="alm-lb-tab-btn ${activeLeaderboardType === 'totalLarp' ? 'active' : ''}"
                        onclick="window.switchAuraLarpLeaderboardType('totalLarp')">
                    👑 Всього ларпів
                </button>
            </div>
            <div id="alm-leaderboard-list" class="alm-leaderboard-list">
                <div style="text-align:center;color:#94a3b8;padding:20px;">Завантаження топу...</div>
            </div>
        `;
    }

    function renderAuraLarpMonsterUI(shouldScrollToChar) {
        const container = document.getElementById('tab-aura-larp-monster');
        if (!container) return;

        const prevViewport = document.getElementById('alm-stairs-viewport');
        const prevScrollTop = prevViewport ? prevViewport.scrollTop : null;

        const s = initAuraLarpMonsterState();

        let offlineBannerHtml = '';
        const offlinePct = getOfflineLarpPercent();

        if (isCheckingGlobalTime && offlinePct > 0) {
            offlineBannerHtml = `
                <div class="alm-offline-banner">
                    <span>🌐 Перевірка глобального часу та офлайн-прогресу...</span>
                </div>
            `;
        } else if (noInternetError && offlinePct > 0) {
            offlineBannerHtml = `
                <div class="alm-offline-banner error">
                    <span>⚠️ Відсутній інтернет. Офлайн-фарм (${offlinePct}%) нарахується після відновлення мережі.</span>
                    <button class="alm-mini-go-btn" onclick="window.retryAuraLarpGlobalTime()">Оновити</button>
                </div>
            `;
        } else if (offlineRewardReport) {
            offlineBannerHtml = `
                <div class="alm-offline-banner success">
                    <span>🌙 Офлайн (${formatDurationUk(offlineRewardReport.elapsedSec)}, <b>${offlineRewardReport.offlinePct}%</b> від ${offlineRewardReport.highestStep} сх.): <b>+${formatLarpValue(offlineRewardReport.earnedOffline)} ларп</b></span>
                    <button class="alm-mini-go-btn" onclick="window.dismissAuraLarpOfflineReport()">OK</button>
                </div>
            `;
        }

        let contentHtml = '';
        if (activeLarpSubTab === 'stairs') {
            contentHtml = renderStairsTabHtml();
        } else if (activeLarpSubTab === 'room') {
            contentHtml = renderRoomTabHtml();
        } else if (activeLarpSubTab === 'multipliers') {
            contentHtml = renderMultipliersTabHtml();
        } else {
            contentHtml = renderLeaderboardTabHtml();
        }

        container.innerHTML = `
            <div class="alm-wrapper">
                <div class="alm-topbar">
                    <button class="alm-back-btn" onclick="window.exitAuraLarpMonsterMode()">⬅️ Назад</button>
                    <div class="alm-topbar-center">
                        <span class="alm-topbar-title">👾 Аура Ларп Монстер</span>
                        <span id="alm-current-step-badge" class="alm-topbar-step-pill">${s.currentStep} / ${MAX_STEP}</span>
                    </div>
                </div>

                ${offlineBannerHtml}

                <div class="alm-balance-card">
                    <div class="alm-balance-row">
                        <span class="alm-balance-icon">👾</span>
                        <span id="alm-larp-balance" class="alm-balance-value">${formatLarpValue(s.larp)}</span>
                        <span class="alm-balance-unit">ларп</span>
                    </div>
                    <div id="alm-larp-rate" class="alm-balance-rate">${formatLarpRate(getLarpPerSecond())} ларп/сек</div>
                </div>

                <div class="alm-subtabs-nav">
                    <button class="alm-subtab-btn ${activeLarpSubTab === 'stairs' ? 'active' : ''}"
                            onclick="window.switchAuraLarpSubTab('stairs')">
                        🪜 Сходи
                    </button>
                    <button class="alm-subtab-btn ${activeLarpSubTab === 'room' ? 'active' : ''}"
                            onclick="window.switchAuraLarpSubTab('room')">
                        🚪 Кімната
                    </button>
                    <button class="alm-subtab-btn ${activeLarpSubTab === 'multipliers' ? 'active' : ''}"
                            onclick="window.switchAuraLarpSubTab('multipliers')">
                        📊 Множники
                    </button>
                    <button class="alm-subtab-btn ${activeLarpSubTab === 'leaderboard' ? 'active' : ''}"
                            onclick="window.switchAuraLarpSubTab('leaderboard')">
                        🏆 Топ
                    </button>
                </div>

                <div class="alm-main-card">
                    ${contentHtml}
                </div>
            </div>
        `;

        if (activeLarpSubTab === 'stairs') {
            if (shouldScrollToChar) {
                setTimeout(() => scrollToCharacterStep(true), 20);
            } else if (prevScrollTop !== null) {
                const newViewport = document.getElementById('alm-stairs-viewport');
                if (newViewport) newViewport.scrollTop = prevScrollTop;
            }
            updateTeleporterDynamicHud();
        }

        if (activeLarpSubTab === 'room') {
            if (activeRoomStep === 20) {
                const snowZone = document.getElementById('alm-snow-zone');
                if (snowZone) {
                    snowZone.addEventListener('pointerdown', handleSnowPointerDown);
                    snowZone.addEventListener('pointermove', handleSnowPointerSwipe);
                }
                renderSnowLeaderboardList();
            } else if (activeRoomStep === 30) {
                const trashZone = document.getElementById('alm-trash-zone');
                if (trashZone) {
                    trashZone.addEventListener('pointerdown', handleTrashPointerDown);
                }
                renderTrashLeaderboardList();
            } else if (activeRoomStep === 50) {
                renderFeatherLeaderboardList();
            } else if (activeRoomStep === 70) {
                const mergeZone = document.getElementById('alm-merge-zone');
                if (mergeZone) {
                    mergeZone.addEventListener('pointerdown', handleMergePointerDown);
                }
                renderVitaminLeaderboardList();
            } else if (activeRoomStep === 120) {
                renderStoneLeaderboardList();
            } else if (activeRoomStep === 140) {
                renderFireSnowLeaderboardList();
            } else if (activeRoomStep === 150) {
                renderOrangutanHeadLeaderboardList();
            } else if (activeRoomStep === 230) {
                bindRoom230MergeHandlers();
                renderRoom230Items();
                renderVitaminLeaderboardList();
            } else if ([240, 250, 260].includes(activeRoomStep)) {
                updateAddedRoomDynamicHud();
            } else if ([170, 190, 200, 220].includes(activeRoomStep)) {
                if (activeRoomStep === 190) bindMagicZonePointerHandlers();
                renderAdvancedRoomLeaderboards();
            }
        }

        if (activeLarpSubTab === 'leaderboard') {
            renderLarpLeaderboardList();
        }
    }

    function switchAuraLarpSubTab(subTab) {
        if (!['stairs', 'room', 'multipliers', 'leaderboard'].includes(subTab)) return;
        if (subTab !== 'room') {
            // Перехід між вкладками не зупиняє відкривання титулів.
            fishIndexVisible = false;
        }
        activeLarpSubTab = subTab;
        if (subTab === 'room') {
            const s = initAuraLarpMonsterState();
            if (ROOM_STEPS.includes(s.currentStep)) {
                activeRoomStep = s.currentStep;
            }
        }
        persistAuraLarpState(false);
        renderAuraLarpMonsterUI(subTab === 'stairs');
    }

    // ------------------------------------------
    // ВХІД І ВИХІД З РЕЖИМУ АУРА ЛАРП МОНСТЕР (ОКРЕМА ВКЛАДКА)
    // ------------------------------------------
    function findMainTabNav() {
        const directNav = document.querySelector('.tab-nav, .tabs-nav, .nav-tabs, #tab-nav, .tabs, nav.tabs, .main-tabs');
        if (directNav) return directNav;

        const sampleTabBtn = document.querySelector('.tab-btn:not(#alm-main-tab-btn), .nav-btn:not(#alm-main-tab-btn), [data-tab]:not(#alm-main-tab-btn), button[onclick*="switchTab("]:not(#alm-main-tab-btn)');
        if (sampleTabBtn && sampleTabBtn.parentElement) {
            return sampleTabBtn.parentElement;
        }
        return null;
    }

    function removeAuraLarpFromMinigames() {
        const oldCard = document.getElementById('alm-entry-card');
        if (oldCard) oldCard.remove();

        const oldFallbackBtn = document.getElementById('alm-nav-fallback-btn');
        if (oldFallbackBtn) oldFallbackBtn.remove();

        const minigamesTab = document.getElementById('tab-minigames') || document.querySelector('[id*="minigame"]');
        if (!minigamesTab) return;

        minigamesTab.querySelectorAll('button, .minigame-card, .card, .upgrade-card, [onclick]').forEach(el => {
            if (el.id === 'alm-main-tab-btn') return;
            const onclickVal = el.getAttribute('onclick') || '';
            const textVal = (el.textContent || '').toLowerCase();
            if (onclickVal.includes('enterAuraLarpMonsterMode') || textVal.includes('аура ларп монстер')) {
                const cardContainer = el.closest('.minigame-card, .card, .upgrade-card') || el;
                if (cardContainer && cardContainer !== minigamesTab) {
                    cardContainer.remove();
                } else {
                    el.remove();
                }
            }
        });
    }

    function cleanupAuraLarpModeOnTabSwitch() {
        if (!isAuraLarpModeActive) return;
        isAuraLarpModeActive = false;
        draggingTrashId = null;
        draggingMergeId = null;
        isPointerSwipingSnow = false;

        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }

        const gameScreen = document.getElementById('game-screen');
        if (gameScreen) {
            gameScreen.classList.remove('alm-mode-active');
        }

        const tabBtn = document.getElementById('alm-main-tab-btn');
        if (tabBtn) {
            tabBtn.classList.remove('active');
        }

        const almContainer = document.getElementById('tab-aura-larp-monster');
        if (almContainer) {
            almContainer.classList.remove('active');
            almContainer.style.display = 'none';
        }

        document.querySelectorAll('.tab-content').forEach(tc => {
            if (tc.id !== 'tab-aura-larp-monster') {
                tc.style.display = '';
            }
        });

        updateTopGameHeader();
        persistAuraLarpState(true);
    }

    function installSwitchTabHook() {
        if (typeof window.switchTab === 'function' && !window.switchTab.__almWrapped) {
            const origSwitchTab = window.switchTab;
            const wrappedSwitchTab = function (tabName) {
                if (tabName === 'aura-larp-monster' || tabName === 'tab-aura-larp-monster') {
                    window.enterAuraLarpMonsterMode();
                    return;
                }
                cleanupAuraLarpModeOnTabSwitch();
                return origSwitchTab.apply(this, arguments);
            };
            wrappedSwitchTab.__almWrapped = true;
            window.switchTab = wrappedSwitchTab;
        }
    }

    function bindSiblingTabListeners(tabNav) {
        if (!tabNav || tabNav.__almDelegatedClick) return;
        tabNav.__almDelegatedClick = true;
        tabNav.addEventListener('click', function (e) {
            const clickedBtn = e.target && e.target.closest ? e.target.closest('button, .tab-btn, .nav-btn, [data-tab]') : null;
            if (!clickedBtn || clickedBtn.id === 'alm-main-tab-btn' || clickedBtn.id === 'alm-home-tab-btn') return;
            if (isAuraLarpModeActive) {
                cleanupAuraLarpModeOnTabSwitch();
                clickedBtn.classList.add('active');
            }
        }, true);
    }

    function extractTabIdFromButton(btn) {
        if (!btn) return null;
        const dataTab = btn.getAttribute('data-tab');
        if (dataTab && dataTab !== 'aura-larp-monster' && dataTab !== 'alm-home') {
            return dataTab;
        }
        const onclickAttr = btn.getAttribute('onclick') || '';
        const match = onclickAttr.match(/switchTab\s*\(\s*['"]([^'"]+)['"]\s*\)/);
        if (match && match[1] && match[1] !== 'aura-larp-monster') {
            return match[1];
        }
        return null;
    }

    function syncNavigationTabsVisibility() {
        const tabNav = findMainTabNav();
        if (!tabNav) return;

        const homeTabBtn = document.getElementById('alm-home-tab-btn');
        const mainTabBtn = document.getElementById('alm-main-tab-btn');

        tabNav.querySelectorAll('button, .tab-btn, .nav-btn, [data-tab]').forEach(btn => {
            if (btn.id === 'alm-main-tab-btn' || btn.id === 'alm-home-tab-btn') return;
            if (isAuraLarpModeActive) {
                btn.classList.add('alm-world-tab-hidden');
                btn.classList.remove('active');
            } else {
                btn.classList.remove('alm-world-tab-hidden');
            }
        });

        if (homeTabBtn) {
            homeTabBtn.style.display = isAuraLarpModeActive ? '' : 'none';
            homeTabBtn.classList.remove('active');
        }

        if (mainTabBtn) {
            mainTabBtn.style.display = '';
            mainTabBtn.classList.toggle('active', isAuraLarpModeActive);
        }
    }

    function ensureAuraLarpEntryButton() {
        injectAuraLarpStyles();
        installSwitchTabHook();
        removeAuraLarpFromMinigames();

        const tabNav = findMainTabNav();
        if (!tabNav) return;

        bindSiblingTabListeners(tabNav);

        const siblingTabBtn = tabNav.querySelector('.tab-btn:not(#alm-main-tab-btn):not(#alm-home-tab-btn), .nav-btn:not(#alm-main-tab-btn):not(#alm-home-tab-btn), button:not(#alm-main-tab-btn):not(#alm-home-tab-btn)');
        const baseTabClass = siblingTabBtn
            ? siblingTabBtn.className.replace(/\bactive\b/g, '').replace(/\balm-world-tab-hidden\b/g, '').trim()
            : 'tab-btn';

        let homeTabBtn = document.getElementById('alm-home-tab-btn');
        if (!homeTabBtn) {
            homeTabBtn = document.createElement('button');
            homeTabBtn.id = 'alm-home-tab-btn';
            homeTabBtn.type = 'button';
            homeTabBtn.setAttribute('data-tab', 'alm-home');
            homeTabBtn.className = `${baseTabClass} alm-home-nav-btn`.trim();
            homeTabBtn.textContent = '🏠 Додому';
            homeTabBtn.style.display = isAuraLarpModeActive ? '' : 'none';
            homeTabBtn.onclick = function () {
                window.exitAuraLarpMonsterMode();
            };
            tabNav.appendChild(homeTabBtn);
        }

        const existingNavTrigger = tabNav.querySelector('[onclick*="enterAuraLarpMonsterMode"]');
        if (existingNavTrigger && existingNavTrigger.id !== 'alm-main-tab-btn') {
            existingNavTrigger.id = 'alm-main-tab-btn';
            existingNavTrigger.setAttribute('data-tab', 'aura-larp-monster');
            existingNavTrigger.classList.add('alm-entry-nav-btn');
            existingNavTrigger.textContent = '👾 Аура ларп монстер';
            existingNavTrigger.onclick = function () {
                window.enterAuraLarpMonsterMode();
            };
        } else if (!document.getElementById('alm-main-tab-btn')) {
            const tabBtn = document.createElement('button');
            tabBtn.id = 'alm-main-tab-btn';
            tabBtn.type = 'button';
            tabBtn.setAttribute('data-tab', 'aura-larp-monster');
            tabBtn.className = `${baseTabClass} alm-entry-nav-btn`.trim();
            tabBtn.textContent = '👾 Аура ларп монстер';
            tabBtn.onclick = function () {
                window.enterAuraLarpMonsterMode();
            };
            tabNav.appendChild(tabBtn);
        }

        syncNavigationTabsVisibility();
    }

    function ensureAuraLarpContainer() {
        let container = document.getElementById('tab-aura-larp-monster');
        if (!container) {
            const existingContent = document.querySelector('.tab-content');
            const parentEl = (existingContent && existingContent.parentElement) || document.getElementById('game-screen') || document.body;
            container = document.createElement('div');
            container.id = 'tab-aura-larp-monster';
            container.className = 'tab-content';
            parentEl.appendChild(container);
        }
        return container;
    }

    function cleanupAuraLarpModeOnTabSwitch() {
        if (!isAuraLarpModeActive) return;
        isAuraLarpModeActive = false;
        draggingTrashId = null;
        draggingMergeId = null;
        isPointerSwipingSnow = false;

        stopHeaderAntiJitterObserver();

        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }

        const gameScreen = document.getElementById('game-screen');
        if (gameScreen) {
            gameScreen.classList.remove('alm-mode-active');
        }

        syncNavigationTabsVisibility();

        const almContainer = document.getElementById('tab-aura-larp-monster');
        if (almContainer) {
            almContainer.classList.remove('active');
            almContainer.style.display = 'none';
        }

        document.querySelectorAll('.tab-content').forEach(tc => {
            if (tc.id !== 'tab-aura-larp-monster') {
                tc.style.display = '';
            }
        });

        updateTopGameHeader();
        persistAuraLarpState(true);
    }

    function enterAuraLarpMonsterMode() {
        const s = initAuraLarpMonsterState();
        ensureAddedContentState(s);
        attachStateToRoot(s);
        if (typeof window.syncFullAccountToFirebase === 'function') {
            window.syncFullAccountToFirebase();
        }
        injectAuraLarpStyles();
        injectAddedRoomStyles();
        ensureAuraLarpEntryButton();

        const tabNav = findMainTabNav();
        if (tabNav && !isAuraLarpModeActive) {
            const activeWorldBtn = tabNav.querySelector('.active:not(#alm-main-tab-btn):not(#alm-home-tab-btn)');
            const detectedTabId = extractTabIdFromButton(activeWorldBtn);
            if (detectedTabId) {
                lastNormalTabId = detectedTabId;
            }
        }

        isAuraLarpModeActive = true;
        activeLarpSubTab = s.savedSubTab || 'stairs';
        activeRoomStep = ROOM_STEPS.includes(s.savedRoomStep) ? s.savedRoomStep : (ROOM_STEPS.includes(s.currentStep) ? s.currentStep : 10);

        const gameScreen = document.getElementById('game-screen');
        if (gameScreen) {
            gameScreen.classList.add('alm-mode-active');
        }

        if (tabNav) {
            tabNav.style.display = '';
        }
        syncNavigationTabsVisibility();

        document.querySelectorAll('.tab-content').forEach(tc => {
            tc.classList.remove('active');
            tc.style.display = 'none';
        });

        const almContainer = ensureAuraLarpContainer();
        almContainer.classList.add('active');
        almContainer.style.display = 'flex';

        renderAuraLarpMonsterUI(activeLarpSubTab === 'stairs');
        updateTopGameHeader();
        startHeaderAntiJitterObserver();
        startVisualAnimationLoop();
        verifyGlobalTimeAndApplyOfflineProgress();
        syncLarpLeaderboard(true);
        persistAuraLarpState(false);
    }

    function exitAuraLarpMonsterMode() {
        // Вихід із режиму/перехід на іншу вкладку не зупиняє авто-відкривання.
        // Глобальний ігровий цикл продовжує його, поки персонаж залишається на сходинці 170.
        persistAuraLarpState(false);
        cleanupAuraLarpModeOnTabSwitch();

        const tabNav = findMainTabNav();
        if (tabNav) {
            tabNav.style.display = '';
        }

        if (typeof window.switchTab === 'function') {
            let targetTabId = lastNormalTabId || 'clicker';
            if (tabNav) {
                const candidateBtn = tabNav.querySelector(`[data-tab="${targetTabId}"]:not(#alm-main-tab-btn):not(#alm-home-tab-btn)`)
                    || tabNav.querySelector('.tab-btn:not(#alm-main-tab-btn):not(#alm-home-tab-btn), .nav-btn:not(#alm-main-tab-btn):not(#alm-home-tab-btn), [data-tab]:not(#alm-main-tab-btn):not(#alm-home-tab-btn), button:not(#alm-main-tab-btn):not(#alm-home-tab-btn)');
                const extracted = extractTabIdFromButton(candidateBtn);
                if (extracted) {
                    targetTabId = extracted;
                }
            }
            window.switchTab(targetTabId);
        }

        ensureAuraLarpEntryButton();
        updateTopGameHeader();
    }

    // ------------------------------------------
    // СТИЛІ МОДУЛЯ (ЗБЕРЕЖЕНО ОРИГІНАЛЬНИЙ ДИЗАЙН)
    // ------------------------------------------
    function injectAuraLarpStyles() {
        if (document.getElementById('alm-module-styles')) return;
        const style = document.createElement('style');
        style.id = 'alm-module-styles';
        style.textContent = `
            .alm-world-tab-hidden {
                display: none !important;
            }
            .alm-top-larp,
            .alm-top-room {
                font-variant-numeric: tabular-nums !important;
                min-width: 146px !important;
                box-sizing: border-box !important;
                justify-content: center !important;
                transform: none !important;
                transition: none !important;
                animation: none !important;
            }
            .alm-top-larp #aura-count,
            .alm-top-larp #cps-count,
            .alm-top-room #energy-count,
            .alm-top-room #energy-timer-subtext {
                font-variant-numeric: tabular-nums !important;
                display: inline-block;
            }
            .alm-home-nav-btn {
                background: linear-gradient(135deg, #0ea5e9, #2563eb) !important;
                color: #fff !important;
                border-color: #7dd3fc !important;
                box-shadow: 0 2px 10px rgba(14, 165, 233, 0.35);
            }
            .alm-home-nav-btn:hover {
                filter: brightness(1.08);
            }
            .alm-entry-nav-btn {
                background: linear-gradient(135deg, #7e22ce, #4f46e5) !important;
                color: #fff !important;
                border-color: #c084fc !important;
                box-shadow: 0 2px 10px rgba(147, 51, 234, 0.35);
            }
            .alm-entry-nav-btn:hover {
                filter: brightness(1.08);
            }
            #tab-aura-larp-monster {
                width: 100%;
                max-width: 780px;
                padding: 10px 12px 24px 12px;
                flex-direction: column;
                align-items: center;
            }
            .alm-wrapper {
                width: 100%;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .alm-topbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(148, 163, 184, 0.25);
                border-radius: 14px;
                padding: 8px 10px;
            }
            .alm-back-btn {
                background: rgba(51, 65, 85, 0.85);
                color: #f8fafc;
                border: 1px solid rgba(148, 163, 184, 0.35);
                border-radius: 10px;
                padding: 7px 12px;
                font-weight: 800;
                font-size: 0.82rem;
                cursor: pointer;
            }
            .alm-topbar-center {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
                justify-content: center;
            }
            .alm-topbar-title {
                font-weight: 900;
                font-size: 0.98rem;
                color: #f8fafc;
            }
            .alm-topbar-step-pill {
                background: rgba(56, 189, 248, 0.18);
                border: 1px solid rgba(56, 189, 248, 0.45);
                color: #38bdf8;
                font-weight: 900;
                font-size: 0.78rem;
                padding: 3px 9px;
                border-radius: 999px;
            }
            .alm-offline-banner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 8px 12px;
                border-radius: 12px;
                background: rgba(30, 41, 59, 0.9);
                border: 1px solid rgba(148, 163, 184, 0.3);
                font-size: 0.82rem;
                color: #e2e8f0;
            }
            .alm-offline-banner.error {
                border-color: rgba(239, 68, 68, 0.5);
                background: rgba(127, 29, 29, 0.45);
                color: #fecaca;
            }
            .alm-offline-banner.success {
                border-color: rgba(74, 222, 128, 0.55);
                background: rgba(20, 83, 45, 0.45);
                color: #bbf7d0;
            }
            .alm-balance-card {
                background: linear-gradient(135deg, rgba(30, 27, 75, 0.94), rgba(15, 23, 42, 0.96));
                border: 2px solid rgba(168, 85, 247, 0.45);
                border-radius: 16px;
                padding: 12px 16px;
                text-align: center;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            }
            .alm-balance-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            .alm-balance-icon { font-size: 1.5rem; }
            .alm-balance-value {
                font-size: 1.75rem;
                font-weight: 900;
                color: #f8fafc;
                font-variant-numeric: tabular-nums;
            }
            .alm-balance-unit {
                font-size: 0.95rem;
                font-weight: 800;
                color: #c084fc;
            }
            .alm-balance-rate {
                font-size: 0.88rem;
                font-weight: 800;
                color: #4ade80;
                margin-top: 2px;
            }
            .alm-subtabs-nav {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 6px;
            }
            .alm-subtab-btn {
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(148, 163, 184, 0.25);
                color: #cbd5e1;
                border-radius: 12px;
                padding: 9px 6px;
                font-weight: 800;
                font-size: 0.82rem;
                cursor: pointer;
                transition: all 0.15s;
            }
            .alm-subtab-btn.active {
                background: linear-gradient(135deg, #7e22ce, #4f46e5);
                color: #fff;
                border-color: #c084fc;
                box-shadow: 0 0 12px rgba(168, 85, 247, 0.4);
            }
            .alm-main-card {
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(148, 163, 184, 0.22);
                border-radius: 16px;
                padding: 12px;
                width: 100%;
            }
            .alm-stairs-header-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
                margin-bottom: 10px;
            }
            .alm-stairs-caption {
                font-size: 0.78rem;
                color: #94a3b8;
                font-weight: 700;
            }
            .alm-unlock-step-btn {
                background: linear-gradient(135deg, #22c55e, #16a34a);
                color: #052e16;
                border: none;
                border-radius: 10px;
                padding: 8px 12px;
                font-weight: 900;
                font-size: 0.8rem;
                cursor: pointer;
            }
            .alm-unlock-step-btn:disabled {
                background: #334155;
                color: #94a3b8;
                cursor: not-allowed;
            }
            .alm-stairs-viewport {
                position: relative;
                width: 100%;
                height: 440px;
                overflow-y: auto;
                overflow-x: hidden;
                background: linear-gradient(180deg, rgba(2, 6, 23, 0.95), rgba(15, 23, 42, 0.9));
                border: 1px solid rgba(148, 163, 184, 0.2);
                border-radius: 14px;
            }
            .alm-stairs-track {
                position: relative;
                width: 100%;
            }
            .alm-stair-row {
                position: absolute;
                left: 0;
                right: 0;
                height: 38px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 10px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.08);
                cursor: pointer;
                transition: background 0.15s;
            }
            .alm-stair-row.unlocked:hover {
                background: rgba(56, 189, 248, 0.08);
            }
            .alm-stair-row.current-step {
                background: rgba(74, 222, 128, 0.12);
            }
            .alm-stair-row.target-step {
                background: rgba(250, 204, 21, 0.1);
            }
            .alm-step-bar {
                position: absolute;
                bottom: 4px;
                height: 8px;
                border-radius: 6px;
                background: #334155;
            }
            .alm-stair-row.unlocked .alm-step-bar {
                background: linear-gradient(90deg, #38bdf8, #818cf8);
                box-shadow: 0 0 8px rgba(56, 189, 248, 0.45);
            }
            .alm-stair-row.next-unlock .alm-step-bar {
                background: linear-gradient(90deg, #f59e0b, #eab308);
            }
            .alm-step-center-info {
                margin-left: 48%;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .alm-step-num {
                font-weight: 900;
                font-size: 0.85rem;
                color: #f8fafc;
            }
            .alm-step-mult {
                font-weight: 800;
                font-size: 0.78rem;
                color: #4ade80;
            }
            .alm-step-right-slot {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            .alm-room-chip-btn {
                background: rgba(56, 189, 248, 0.2);
                border: 1px solid rgba(56, 189, 248, 0.55);
                color: #e0f2fe;
                border-radius: 8px;
                padding: 3px 7px;
                font-size: 0.72rem;
                font-weight: 800;
                cursor: pointer;
            }
            .alm-room-chip-btn.locked {
                opacity: 0.55;
            }
            .alm-step-cost-tag {
                font-size: 0.74rem;
                font-weight: 800;
                color: #fbbf24;
            }
            .alm-character {
                position: absolute;
                transform: translateX(-50%);
                display: flex;
                flex-direction: column;
                align-items: center;
                pointer-events: none;
                z-index: 15;
            }
            .alm-char-status {
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(56, 189, 248, 0.5);
                color: #38bdf8;
                font-size: 0.68rem;
                font-weight: 900;
                padding: 1px 6px;
                border-radius: 8px;
                white-space: nowrap;
                margin-bottom: 2px;
            }
            .alm-char-avatar {
                font-size: 1.45rem;
                filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            }
            .alm-character.is-moving .alm-char-avatar {
                animation: almBounce 0.35s infinite alternate;
            }
            @keyframes almBounce {
                from { transform: translateY(0); }
                to { transform: translateY(-4px); }
            }
            .alm-room-selector {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-bottom: 10px;
            }
            .alm-room-pill {
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.25);
                color: #cbd5e1;
                border-radius: 10px;
                padding: 6px 9px;
                font-size: 0.75rem;
                font-weight: 800;
                cursor: pointer;
            }
            .alm-room-pill.active {
                background: linear-gradient(135deg, #2563eb, #7c3aed);
                color: #fff;
                border-color: #93c5fd;
            }
            .alm-room-pill.locked {
                opacity: 0.55;
            }
            .alm-room-alert {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 8px 12px;
                border-radius: 12px;
                margin-bottom: 10px;
                font-size: 0.8rem;
            }
            .alm-room-alert.locked {
                background: rgba(127, 29, 29, 0.45);
                border: 1px solid rgba(239, 68, 68, 0.45);
                color: #fecaca;
            }
            .alm-room-alert.warning {
                background: rgba(120, 53, 15, 0.45);
                border: 1px solid rgba(245, 158, 11, 0.5);
                color: #fde68a;
            }
            .alm-mini-go-btn {
                background: #f59e0b;
                color: #1c1917;
                border: none;
                border-radius: 8px;
                padding: 5px 10px;
                font-weight: 900;
                font-size: 0.76rem;
                cursor: pointer;
            }
            .alm-centered-room-section {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .alm-section-heading {
                font-weight: 900;
                font-size: 0.95rem;
                color: #f8fafc;
                margin-bottom: 2px;
            }
            .alm-hero-upg-card {
                display: flex;
                align-items: center;
                gap: 10px;
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.25);
                border-radius: 14px;
                padding: 12px;
            }
            .alm-hero-upg-card.dimmed,
            .alm-room-split-grid.dimmed,
            .alm-storm-hero-box.dimmed {
                opacity: 0.65;
            }
            .alm-hero-upg-card.emerald-theme {
                border-color: rgba(74, 222, 128, 0.4);
            }
            .alm-hero-upg-card.snow-theme {
                border-color: rgba(56, 189, 248, 0.4);
            }
            .alm-hero-upg-card.purple-theme {
                border-color: rgba(192, 132, 252, 0.45);
            }
            .alm-hero-upg-card.crimson-theme {
                border-color: rgba(248, 113, 113, 0.45);
            }
            .alm-hero-upg-card.gold-theme {
                border-color: rgba(250, 204, 21, 0.5);
            }
            .alm-hero-upg-icon {
                font-size: 1.8rem;
                width: 44px;
                height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(15, 23, 42, 0.85);
                border-radius: 12px;
                flex-shrink: 0;
            }
            .alm-hero-upg-body {
                flex: 1;
                min-width: 0;
            }
            .alm-hero-upg-title {
                font-weight: 900;
                font-size: 0.9rem;
                color: #f8fafc;
            }
            .alm-lvl-pill {
                display: inline-block;
                background: rgba(168, 85, 247, 0.25);
                border: 1px solid rgba(192, 132, 252, 0.45);
                color: #e9d5ff;
                font-size: 0.7rem;
                padding: 1px 6px;
                border-radius: 6px;
                margin-left: 4px;
            }
            .alm-hero-upg-effect {
                font-size: 0.8rem;
                color: #cbd5e1;
                margin-top: 2px;
            }
            .alm-hero-upg-cost {
                font-size: 0.8rem;
                color: #fbbf24;
                margin-top: 2px;
            }
            .alm-hero-upg-btn {
                background: linear-gradient(135deg, #22c55e, #16a34a);
                color: #052e16;
                border: none;
                border-radius: 10px;
                padding: 9px 14px;
                font-weight: 900;
                font-size: 0.8rem;
                cursor: pointer;
                flex-shrink: 0;
            }
            .alm-hero-upg-btn.snow {
                background: linear-gradient(135deg, #38bdf8, #0284c7);
                color: #fff;
            }
            .alm-hero-upg-btn.purple {
                background: linear-gradient(135deg, #c084fc, #9333ea);
                color: #fff;
            }
            .alm-hero-upg-btn.crimson {
                background: linear-gradient(135deg, #fb7185, #e11d48);
                color: #fff;
            }
            .alm-hero-upg-btn.gold {
                background: linear-gradient(135deg, #facc15, #d97706);
                color: #1c1917;
            }
            .alm-hero-upg-btn:disabled {
                background: #334155 !important;
                color: #94a3b8 !important;
                cursor: not-allowed;
            }
            .alm-room-split-grid {
                display: grid;
                grid-template-columns: 1.15fr 0.85fr;
                gap: 10px;
            }
            @media (max-width: 640px) {
                .alm-room-split-grid {
                    grid-template-columns: 1fr;
                }
            }
            .alm-room-left-col,
            .alm-room-right-col {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .alm-zone-topbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.2);
                border-radius: 10px;
                padding: 7px 10px;
                font-size: 0.78rem;
                color: #e2e8f0;
            }
            .alm-snow-zone,
            .alm-trash-zone,
            .alm-chicken-arena,
            .alm-merge-zone,
            .alm-drill-zone {
                position: relative;
                width: 100%;
                height: 290px;
                border-radius: 14px;
                background: radial-gradient(circle at center, rgba(30, 41, 59, 0.9), rgba(2, 6, 23, 0.96));
                border: 1px solid rgba(148, 163, 184, 0.25);
                overflow: hidden;
                touch-action: none;
            }
            .alm-drill-zone {
                height: auto;
                min-height: 290px;
                padding: 36px 10px 12px 10px;
            }
            .alm-zone-counter {
                position: absolute;
                top: 8px;
                right: 10px;
                background: rgba(15, 23, 42, 0.88);
                border: 1px solid rgba(148, 163, 184, 0.28);
                color: #e2e8f0;
                font-size: 0.74rem;
                font-weight: 800;
                padding: 2px 8px;
                border-radius: 8px;
                z-index: 6;
            }
            .alm-snow-hint {
                position: absolute;
                top: 8px;
                left: 10px;
                max-width: 68%;
                font-size: 0.72rem;
                color: #94a3b8;
                font-weight: 700;
                z-index: 5;
                pointer-events: none;
            }
            .alm-zone-bottom-pill {
                position: absolute;
                bottom: 8px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(15, 23, 42, 0.88);
                border: 1px solid rgba(148, 163, 184, 0.25);
                color: #cbd5e1;
                font-size: 0.7rem;
                font-weight: 800;
                padding: 3px 10px;
                border-radius: 999px;
                white-space: nowrap;
                z-index: 6;
            }
            .alm-snowflake-item,
            .alm-trash-item,
            .alm-merge-item {
                position: absolute;
                transform: translate(-50%, -50%);
                font-size: 1.55rem;
                cursor: pointer;
                user-select: none;
                z-index: 4;
                filter: drop-shadow(0 2px 4px rgba(0,0,0,0.7));
            }
            .alm-snowflake-item.gold,
            .alm-trash-item.gold {
                filter: drop-shadow(0 0 8px #facc15);
            }
            .alm-snowflake-item.emerald,
            .alm-trash-item.emerald {
                filter: drop-shadow(0 0 10px #4ade80);
            }
            .alm-merge-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                background: rgba(30, 41, 59, 0.9);
                border: 1px solid rgba(74, 222, 128, 0.45);
                border-radius: 10px;
                padding: 3px 6px;
            }
            .alm-merge-item.merge-target-highlight {
                border-color: #facc15;
                box-shadow: 0 0 12px rgba(250, 204, 21, 0.8);
            }
            .alm-merge-lvl-badge {
                font-size: 0.62rem;
                font-weight: 900;
                color: #86efac;
            }
            .alm-trash-bin {
                position: absolute;
                bottom: 10px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(30, 41, 59, 0.95);
                border: 2px dashed rgba(250, 204, 21, 0.6);
                border-radius: 12px;
                padding: 6px 18px;
                display: flex;
                align-items: center;
                gap: 6px;
                z-index: 3;
            }
            .alm-trash-bin.bin-highlight {
                border-style: solid;
                border-color: #4ade80;
                background: rgba(20, 83, 45, 0.7);
            }
            .alm-trash-bin-text {
                font-size: 0.8rem;
                font-weight: 900;
                color: #fde047;
            }
            .alm-snow-pop,
            .alm-trash-pop,
            .alm-merge-pop,
            .alm-dmg-pop,
            .alm-drill-pop,
            .alm-feather-loot-pop {
                position: absolute;
                transform: translate(-50%, -50%);
                font-weight: 900;
                font-size: 0.92rem;
                color: #38bdf8;
                pointer-events: none;
                z-index: 30;
                text-shadow: 0 2px 5px rgba(0, 0, 0, 0.9);
                animation: almFloatPop 0.65s ease-out forwards;
            }
            .alm-snow-pop.gold,
            .alm-trash-pop.gold { color: #facc15; }
            .alm-snow-pop.emerald,
            .alm-trash-pop.emerald,
            .alm-merge-pop { color: #4ade80; }
            .alm-dmg-pop { color: #f87171; }
            .alm-drill-pop { color: #e7e5e4; }
            .alm-feather-loot-pop {
                left: 50%;
                top: 48%;
                font-size: 1.25rem;
                color: #fb923c;
            }
            @keyframes almFloatPop {
                0% { opacity: 1; transform: translate(-50%, -50%) scale(0.9); }
                100% { opacity: 0; transform: translate(-50%, -135%) scale(1.1); }
            }
            .alm-chicken-hp-wrap {
                position: absolute;
                top: 10px;
                left: 10px;
                right: 10px;
                z-index: 6;
            }
            .alm-chicken-hp-bar {
                position: relative;
                width: 100%;
                height: 20px;
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(248, 113, 113, 0.5);
                border-radius: 10px;
                overflow: hidden;
            }
            .alm-chicken-hp-fill {
                height: 100%;
                background: linear-gradient(90deg, #dc2626, #f97316);
                transition: width 0.08s linear;
            }
            .alm-chicken-hp-text {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.75rem;
                font-weight: 900;
                color: #fff;
                text-shadow: 0 1px 3px #000;
            }
            .alm-chicken-mob-btn {
                position: absolute;
                top: 52%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(30, 41, 59, 0.9);
                border: 2px solid rgba(251, 146, 60, 0.55);
                border-radius: 18px;
                padding: 12px 18px;
                display: flex;
                flex-direction: column;
                align-items: center;
                cursor: pointer;
                z-index: 5;
            }
            .alm-chicken-mob-btn.rooster {
                border-color: rgba(248, 113, 113, 0.8);
                box-shadow: 0 0 16px rgba(239, 68, 68, 0.35);
            }
            .alm-chicken-mob-btn.golden-rooster {
                border-color: #facc15;
                background: linear-gradient(145deg, rgba(113, 63, 18, 0.7), rgba(30, 41, 59, 0.95));
                box-shadow: 0 0 22px rgba(250, 204, 21, 0.55);
            }
            .alm-chicken-mob-btn.orangutan-boss {
                border-color: rgba(245, 158, 11, 0.75);
                background: linear-gradient(145deg, rgba(120, 53, 15, 0.55), rgba(15, 23, 42, 0.92));
                padding: 10px 14px;
            }
            .alm-chicken-mob-btn.hit {
                animation: almMobHit 0.16s ease-out;
            }
            @keyframes almMobHit {
                0% { transform: translate(-50%, -50%) scale(0.92); }
                100% { transform: translate(-50%, -50%) scale(1); }
            }
            .alm-chicken-sprite {
                font-size: 3.1rem;
                line-height: 1.05;
            }
            .alm-chicken-respawn-box {
                position: absolute;
                top: 52%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(15, 23, 42, 0.94);
                border: 1px solid rgba(251, 146, 60, 0.45);
                border-radius: 16px;
                padding: 14px 18px;
                text-align: center;
                width: 82%;
                z-index: 6;
            }
            .alm-orangutan-target-btn {
                position: absolute;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #ef4444, #b91c1c);
                color: #fff;
                border: 2px solid #fca5a5;
                border-radius: 10px;
                padding: 5px 9px;
                font-size: 0.75rem;
                font-weight: 900;
                cursor: pointer;
                z-index: 12;
                box-shadow: 0 3px 10px rgba(239, 68, 68, 0.55);
                animation: almTargetPop 0.2s ease-out;
            }
            .alm-orangutan-target-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
            @keyframes almTargetPop {
                from { transform: translate(-50%, -50%) scale(0.5); }
                to { transform: translate(-50%, -50%) scale(1); }
            }
            .alm-bomb-launch-btn {
                width: 100%;
                background: linear-gradient(135deg, #f97316, #dc2626);
                color: #fff;
                border: 1px solid #fdba74;
                border-radius: 12px;
                padding: 9px 12px;
                font-weight: 900;
                font-size: 0.82rem;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(220, 38, 38, 0.35);
            }
            .alm-bomb-launch-btn:disabled {
                background: #334155;
                color: #94a3b8;
                border-color: rgba(148, 163, 184, 0.25);
                box-shadow: none;
                cursor: not-allowed;
            }
            .alm-storm-hero-box {
                background: linear-gradient(145deg, rgba(14, 116, 144, 0.42), rgba(15, 23, 42, 0.94));
                border: 1px solid rgba(56, 189, 248, 0.45);
                border-radius: 16px;
                padding: 16px;
                text-align: center;
            }
            .alm-storm-launch-btn {
                background: linear-gradient(135deg, #38bdf8, #0284c7);
                color: #fff;
                border: none;
                border-radius: 12px;
                padding: 10px 18px;
                font-weight: 900;
                font-size: 0.88rem;
                cursor: pointer;
            }
            .alm-storm-launch-btn:disabled {
                background: #334155 !important;
                color: #94a3b8 !important;
                cursor: not-allowed;
            }
            .alm-drill-tools-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 8px;
            }
            .alm-drill-tool-card {
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(168, 162, 158, 0.35);
                border-radius: 12px;
                padding: 9px 10px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .alm-drill-tool-card.locked-tool {
                opacity: 0.72;
            }
            .alm-drill-tool-top {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .alm-drill-tool-icon { font-size: 1.4rem; }
            .alm-drill-tool-title { font-weight: 900; font-size: 0.82rem; color: #f8fafc; }
            .alm-drill-tool-sub { font-size: 0.73rem; color: #a8a29e; }
            .alm-drill-action-btn {
                background: linear-gradient(135deg, #a8a29e, #78716c);
                color: #1c1917;
                border: none;
                border-radius: 9px;
                padding: 7px 11px;
                font-weight: 900;
                font-size: 0.75rem;
                cursor: pointer;
                white-space: nowrap;
            }
            .alm-drill-action-btn.unlock-btn {
                background: linear-gradient(135deg, #f59e0b, #d97706);
                color: #fff;
            }
            .alm-drill-action-btn:disabled {
                background: #334155;
                color: #94a3b8;
                cursor: not-allowed;
            }
            .alm-drill-locked-tag {
                font-size: 0.74rem;
                font-weight: 800;
                color: #94a3b8;
            }
            .alm-side-panel-box {
                background: rgba(30, 41, 59, 0.78);
                border: 1px solid rgba(148, 163, 184, 0.22);
                border-radius: 12px;
                padding: 9px 10px;
            }
            .alm-side-panel-title {
                font-weight: 900;
                font-size: 0.8rem;
                color: #f8fafc;
                margin-bottom: 7px;
            }
            .alm-compact-upg-list {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .alm-compact-upg-card {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                background: rgba(15, 23, 42, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.18);
                border-radius: 10px;
                padding: 7px 9px;
            }
            .alm-compact-upg-name { font-weight: 800; font-size: 0.78rem; color: #f8fafc; }
            .alm-compact-upg-desc { font-size: 0.72rem; color: #cbd5e1; }
            .alm-compact-upg-cost { font-size: 0.72rem; color: #fbbf24; font-weight: 700; }
            .alm-compact-upg-btn {
                background: #22c55e;
                color: #052e16;
                border: none;
                border-radius: 8px;
                width: 32px;
                height: 32px;
                font-weight: 900;
                font-size: 1rem;
                cursor: pointer;
                flex-shrink: 0;
            }
            .alm-compact-upg-btn.snow { background: #38bdf8; color: #082f49; }
            .alm-compact-upg-btn.trash { background: #facc15; color: #422006; }
            .alm-compact-upg-btn.feather { background: #fb923c; color: #431407; }
            .alm-compact-upg-btn.emerald { background: #4ade80; color: #052e16; }
            .alm-compact-upg-btn.stone { background: #a8a29e; color: #1c1917; }
            .alm-compact-upg-btn.fire { background: #fb7185; color: #fff; }
            .alm-compact-upg-btn.amber { background: #f59e0b; color: #1c1917; }
            .alm-compact-upg-btn:disabled {
                background: #334155 !important;
                color: #94a3b8 !important;
                cursor: not-allowed;
            }
            .alm-snow-lb-list {
                max-height: 130px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .alm-snow-lb-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 0.74rem;
                padding: 4px 7px;
                border-radius: 7px;
                background: rgba(15, 23, 42, 0.75);
                color: #e2e8f0;
            }
            .alm-snow-lb-row.is-player {
                border: 1px solid rgba(250, 204, 21, 0.6);
                background: rgba(113, 63, 18, 0.35);
            }
            .alm-snow-lb-rank { font-weight: 900; width: 28px; color: #fbbf24; }
            .alm-snow-lb-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .alm-snow-lb-val { font-weight: 800; color: #38bdf8; }
            .alm-mult-total-card {
                background: linear-gradient(135deg, rgba(20, 83, 45, 0.45), rgba(15, 23, 42, 0.94));
                border: 1px solid rgba(74, 222, 128, 0.45);
                border-radius: 14px;
                padding: 14px;
                text-align: center;
                margin-bottom: 10px;
            }
            .alm-mult-total-value {
                font-size: 1.8rem;
                font-weight: 900;
                color: #4ade80;
            }
            .alm-mult-list {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .alm-mult-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background: rgba(30, 41, 59, 0.82);
                border: 1px solid rgba(148, 163, 184, 0.18);
                border-radius: 10px;
                padding: 9px 12px;
                font-size: 0.82rem;
            }
            .alm-mult-item-name { color: #e2e8f0; font-weight: 700; }
            .alm-mult-item-val { color: #38bdf8; font-weight: 900; }
            .alm-lb-subtabs {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 6px;
                margin-bottom: 10px;
            }
            .alm-lb-tab-btn {
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.25);
                color: #cbd5e1;
                border-radius: 10px;
                padding: 7px 6px;
                font-size: 0.78rem;
                font-weight: 800;
                cursor: pointer;
            }
            .alm-lb-tab-btn.active {
                background: #7c3aed;
                color: #fff;
                border-color: #c084fc;
            }
            .alm-leaderboard-list {
                max-height: 360px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .alm-lb-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background: rgba(30, 41, 59, 0.85);
                border: 1px solid rgba(148, 163, 184, 0.18);
                border-radius: 10px;
                padding: 9px 12px;
                font-size: 0.84rem;
            }
            .alm-lb-row.is-player {
                border: 1px solid #facc15;
                background: rgba(113, 63, 18, 0.35);
            }
            .alm-lb-rank { font-weight: 900; width: 36px; color: #facc15; }
            .alm-lb-name { flex: 1; font-weight: 800; color: #f8fafc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .alm-lb-val { font-weight: 800; color: #4ade80; }

            .alm-advanced-room-head { margin-bottom: 8px; }
            .alm-advanced-room-description, .alm-advanced-muted { color: #cbd5e1; font-size: 0.78rem; line-height: 1.4; }
            .alm-advanced-card { width: 100%; background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.22); border-radius: 13px; padding: 12px; margin: 8px 0; box-sizing: border-box; }
            .alm-advanced-card.dimmed { opacity: .58; }
            .alm-advanced-stats-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 7px; margin: 8px 0; }
            .alm-advanced-stat { background: rgba(30,41,59,.9); border: 1px solid rgba(148,163,184,.18); border-radius: 10px; padding: 9px 6px; text-align: center; color: #cbd5e1; font-size: .72rem; }
            .alm-advanced-stat b { display: block; color: #f8fafc; font-size: .95rem; margin-top: 3px; overflow-wrap: anywhere; }
            .alm-advanced-button-row, .alm-advanced-inline-row { display: flex; gap: 8px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
            .alm-advanced-primary, .alm-advanced-secondary { border: 0; border-radius: 9px; padding: 10px 13px; font-weight: 900; font-size: .82rem; cursor: pointer; color: #fff; background: linear-gradient(135deg,#16a34a,#15803d); }
            .alm-advanced-secondary { background: linear-gradient(135deg,#475569,#334155); }
            .alm-advanced-primary.full { width: 100%; margin: 8px 0; }
            .alm-advanced-primary:disabled, .alm-advanced-secondary:disabled { background: #334155; color: #94a3b8; cursor: not-allowed; }
            .alm-advanced-progress { height: 8px; width: 100%; background: rgba(255,255,255,.11); border-radius: 10px; overflow: hidden; margin: 8px 0; }
            .alm-advanced-progress > div { height: 100%; background: linear-gradient(90deg,#38bdf8,#a78bfa,#4ade80); transition: width .1s linear; }
            .alm-title-open-stage { background: radial-gradient(circle,rgba(124,58,237,.23),rgba(15,23,42,.8)); border: 1px solid rgba(192,132,252,.35); border-radius: 12px; padding: 12px; text-align: center; }
            .alm-title-open-icon { font-size: 2.8rem; display: inline-block; margin-bottom: 5px; }
            .alm-title-open-icon.rolling { animation: almTitleRoll .55s linear infinite; }
            @keyframes almTitleRoll { 0%{transform:rotate(0) scale(.9)} 50%{transform:rotate(180deg) scale(1.16)} 100%{transform:rotate(360deg) scale(.9)} }
            .alm-advanced-title-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; margin-top: 9px; }
            .alm-advanced-title-slot { position: relative; display: flex; flex-direction: column; gap: 3px; align-items: center; text-align: center; padding: 9px 6px; border: 1px solid rgba(148,163,184,.2); border-radius: 10px; background: rgba(30,41,59,.85); color: #f8fafc; min-width: 0; }
            .alm-advanced-title-slot.owned { border-color: rgba(74,222,128,.4); }
            .alm-advanced-title-slot.selected { border: 2px solid #facc15; background: rgba(113,63,18,.4); }
            .alm-advanced-title-slot.unowned { opacity: .48; }
            .alm-advanced-title-slot:disabled { color: #94a3b8; }
            .alm-advanced-slot-icon { font-size: 1.55rem; }
            .alm-advanced-slot-name { font-size: .75rem; font-weight: 900; overflow-wrap: anywhere; }
            .alm-advanced-slot-info { font-size: .66rem; color: #cbd5e1; }
            .alm-advanced-slot-mult { font-size: .8rem; color: #facc15; font-weight: 900; }
            .alm-advanced-selected { font-size: .58rem; color: #4ade80; font-weight: 900; }
            .alm-advanced-chance-list { display: flex; flex-direction: column; gap: 4px; }
            .alm-advanced-chance-row { display: grid; grid-template-columns: 1fr 55px 48px; gap: 6px; align-items: center; background: rgba(30,41,59,.75); border-radius: 7px; padding: 5px 7px; font-size: .7rem; }
            .alm-advanced-chance-row b, .alm-advanced-chance-row span:last-child { text-align: right; color: #facc15; }
            .alm-advanced-leaderboards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; }
            .alm-advanced-leaderboards .alm-advanced-card { min-width: 0; }
            .alm-advanced-recipe-list { display: flex; flex-direction: column; gap: 7px; margin-top: 8px; }
            .alm-advanced-recipe { display: flex; align-items: center; gap: 8px; background: rgba(30,41,59,.82); border: 1px solid rgba(148,163,184,.18); border-radius: 10px; padding: 9px; }
            .alm-advanced-recipe.completed { border-color: rgba(74,222,128,.45); }
            .alm-advanced-recipe-icon { font-size: 1.55rem; width: 34px; text-align: center; flex-shrink: 0; }
            .alm-advanced-recipe-body { flex: 1; min-width: 0; font-size: .78rem; }
            .alm-advanced-recipe-body > b { color: #f8fafc; }
            .alm-advanced-recipe-meta { font-size: .68rem; color: #facc15; margin-top: 4px; }
            .alm-advanced-recipe-actions { display: flex; flex-direction: column; gap: 5px; }
            .alm-advanced-recipe-actions button { padding: 7px 8px; font-size: .68rem; }
            .alm-advanced-warning { color: #f87171; font-size: .68rem; margin-top: 3px; }
            .alm-advanced-upgrade { display: flex; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid rgba(148,163,184,.14); padding: 8px 0; font-size: .8rem; }
            .alm-advanced-upgrade:last-child { border-bottom: 0; }
            .alm-advanced-craft-progress { background: rgba(15,23,42,.8); padding: 9px; border-radius: 9px; font-size: .78rem; }
            .alm-advanced-effect { background: rgba(22,101,52,.25); padding: 6px 8px; margin: 4px 0; border-radius: 7px; color: #bbf7d0; font-size: .75rem; }
            .alm-magic-zone { height: 260px; position: relative; overflow: hidden; border-radius: 13px; border: 1px solid rgba(192,132,252,.55); background: radial-gradient(ellipse at center,rgba(109,40,217,.4),rgba(15,23,42,.95)); touch-action: none; }
            .alm-magic-zone-top { position: absolute; z-index: 2; top: 8px; left: 10px; color: #e9d5ff; font-size: .75rem; }
            .alm-magic-zone-hint { position: absolute; bottom: 8px; left: 0; width: 100%; text-align: center; color: #c4b5fd; font-size: .7rem; pointer-events: none; }
            .alm-magic-particle { position: absolute; transform: translate(-50%,-50%); color: #e9d5ff; font-size: 1.7rem; font-weight: 900; cursor: pointer; text-shadow: 0 0 10px #a855f7,0 0 18px #38bdf8; animation: almMagicPulse 1s ease-in-out infinite alternate; padding: 6px; z-index: 3; touch-action: none; }
            .alm-magic-particle.large { color: #fff7ad; font-size: 3.2rem; padding: 10px; z-index: 4; text-shadow: 0 0 14px #facc15,0 0 28px #fb923c,0 0 42px #c084fc; animation: almLargeMagicPulse .85s ease-in-out infinite alternate; }
            @keyframes almMagicPulse { from{transform:translate(-50%,-50%) scale(.85);filter:brightness(.8)} to{transform:translate(-50%,-50%) scale(1.25);filter:brightness(1.5)} }
            @keyframes almLargeMagicPulse { from{transform:translate(-50%,-50%) scale(.9);filter:brightness(1.05)} to{transform:translate(-50%,-50%) scale(1.2);filter:brightness(1.65)} }
            .alm-magic-pop { position: absolute; transform: translate(-50%,-50%); color: #e9d5ff; font-weight: 900; pointer-events: none; animation: almMagicPop .8s ease-out forwards; z-index: 5; }
            @keyframes almMagicPop { to{opacity:0;transform:translate(-50%,-110px) scale(1.3)} }
            .alm-achievement-total { text-align: center; color: #fde68a; font-weight: 800; font-size: .9rem; }
            .alm-achievement-total b { display: block; font-size: 1.7rem; margin-top: 4px; }
            .alm-achievement-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; }
            .alm-achievement-card { background: rgba(30,41,59,.82); border: 1px solid rgba(148,163,184,.2); padding: 9px; border-radius: 10px; }
            .alm-achievement-title { color: #f8fafc; font-weight: 900; font-size: .8rem; margin-bottom: 4px; }
            .alm-achievement-tiers { display: flex; flex-direction: column; gap: 4px; margin-top: 7px; }
            .alm-achievement-tier { display: flex; justify-content: space-between; gap: 4px; background: rgba(15,23,42,.75); border-radius: 6px; padding: 5px 6px; font-size: .7rem; color: #94a3b8; }
            .alm-achievement-tier.unlocked { color: #bbf7d0; border: 1px solid rgba(74,222,128,.25); }
            .alm-achievement-tier b { color: #facc15; }
            .alm-fishing-pond { height: 230px; border-radius: 14px; position: relative; overflow: hidden; border: 2px solid rgba(56,189,248,.55); background: radial-gradient(ellipse at 48% 55%,#0e7490 0%,#075985 45%,#082f49 100%); }
            .alm-fishing-pond:before { content:''; position:absolute; inset:0; background:repeating-linear-gradient(165deg,transparent 0 18px,rgba(186,230,253,.08) 19px 21px); animation:almWaterFlow 5s linear infinite; }
            @keyframes almWaterFlow { to{background-position:120px 0} }
            .alm-pond-moon { position:absolute; right:18px; top:10px; font-size:1.8rem; }
            .alm-pond-ripples { position:absolute; top:50%; left:0; width:100%; text-align:center; color:rgba(186,230,253,.45); letter-spacing:10px; font-size:1.5rem; }
            .alm-fishing-float { position:absolute; left:50%; top:51%; transform:translate(-50%,-50%); font-size:2rem; z-index:2; animation:almFloatBob 2s ease-in-out infinite; }
            @keyframes almFloatBob { 50%{transform:translate(-50%,-64%)} }
            .alm-fishing-pond.is-biting .alm-fishing-float { animation:almFloatBite .16s linear infinite alternate; }
            @keyframes almFloatBite { to{transform:translate(-50%,-90%) rotate(12deg)} }
            .alm-fishing-bite-effect { position:absolute; z-index:3; top:22%; left:0; width:100%; text-align:center; font-size:1.45rem; font-weight:1000; color:#fef08a; text-shadow:0 0 12px #f97316; animation:almBiteFlash .22s linear infinite alternate; }
            @keyframes almBiteFlash { to{transform:scale(1.18);opacity:.55} }
            .alm-pond-caption { position:absolute; bottom:11px; left:0; width:100%; text-align:center; color:#e0f2fe; font-size:.78rem; font-weight:800; text-shadow:0 1px 3px #082f49; z-index:4; padding:0 8px; }
            .alm-advanced-result { text-align:center; color:#fde68a; font-weight:800; font-size:.8rem; padding:7px 2px; }
            .alm-advanced-primary.bite-button { background:linear-gradient(135deg,#f97316,#dc2626); animation:almBiteButton .25s linear infinite alternate; }
            @keyframes almBiteButton { to{filter:brightness(1.3);transform:scale(1.015)} }
            @media (max-width:520px) { .alm-advanced-stats-grid{grid-template-columns:1fr 1fr}.alm-advanced-title-grid,.alm-achievement-grid{grid-template-columns:1fr 1fr}.alm-advanced-leaderboards{grid-template-columns:1fr}.alm-advanced-recipe{align-items:flex-start}.alm-advanced-recipe-actions{min-width:76px} }
        `;
        document.head.appendChild(style);
    }


    // ----------------------------------------------------------
    // ДІЇ КІМНАТ 170–220
    // ----------------------------------------------------------
    // Кожен унікальний знайдений титул підсилює вагу всіх титулів із базовим шансом <1% на 10%.
    // Після підсилення таблиця нормалізується до 100%, тому показані шанси відповідають реальному розіграшу.
    function getTitleDropTable(sourceState = initAuraLarpMonsterState()) {
        const s = sourceState;
        const discoveredTypes = TITLE_CONFIG.filter(title => Number(s.titleCounts && s.titleCounts[title.id] || 0) > 0).length;
        const weighted = TITLE_CONFIG.map(title => ({
            ...title,
            baseChance: title.chance,
            weight: title.chance * (title.chance < 1 ? 1 + discoveredTypes * 0.10 : 1)
        }));
        const totalWeight = weighted.reduce((sum, title) => sum + title.weight, 0) || 1;
        return weighted.map(title => ({
            ...title,
            chance: title.weight / totalWeight * 100
        }));
    }

    function formatTitleChancePercent(value) {
        const n = Number(value) || 0;
        const decimals = n >= 10 ? 2 : n >= 1 ? 3 : n >= 0.01 ? 4 : 6;
        return Number(n.toFixed(decimals)).toString();
    }

    // Шанси титулів менше 1% показуємо як "1/N", а не дробовим відсотком.
    function formatTitleChanceDisplay(value) {
        const n = Number(value) || 0;
        if (n > 0 && n < 1) {
            const denominator = Math.max(1, Math.round(100 / n));
            return `1/${denominator}`;
        }
        return `${formatTitleChancePercent(n)}%`;
    }

    function rollWeightedEntry(config) {
        const roll = Math.random() * 100;
        let acc = 0;
        for (const item of config) {
            acc += item.chance;
            if (roll < acc) return item;
        }
        return config[config.length - 1];
    }

    // Визначаємо конкретний титул на початку анімації й зберігаємо його до завершення відкривання.
    function getPendingTitle(s) {
        let title = TITLE_CONFIG.find(item => item.id === s.pendingTitleId) || null;
        if (!title && Number(s.titleOpenRemainingSec || 0) > 0) {
            title = rollWeightedEntry(getTitleDropTable(s));
            s.pendingTitleId = title.id;
        }
        return title;
    }

    function startTitleOpening() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(170) || (s.titleOpenRemainingSec || 0) > 0 || s.larp < TITLE_OPEN_COST) return false;
        s.larp = Number((s.larp - TITLE_OPEN_COST).toFixed(4));
        s.pendingTitleId = rollWeightedEntry(getTitleDropTable(s)).id;
        s.titleOpenRemainingSec = getTitleOpeningDuration();
        persistAuraLarpState(true);
        return true;
    }

    function openTitleOnce() {
        const s = initAuraLarpMonsterState();
        if (!startTitleOpening()) return;
        s.titleAutoOpen = false;
        renderAuraLarpMonsterUI(false);
    }

    function toggleTitleAuto() {
        const s = initAuraLarpMonsterState();
        if (s.titleAutoOpen) {
            s.titleAutoOpen = false;
        } else {
            if (!canInteractWithRoom(170) || s.larp < TITLE_OPEN_COST) return;
            s.titleAutoOpen = true;
        }
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyTitleSpeedUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(170) || s.titleUpgradeLvl >= TITLE_UPGRADE_MAX_LVL) return;
        const cost = getTitleUpgradeCost();
        if (s.larp < cost) return;
        s.larp -= cost;
        s.titleUpgradeLvl++;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function toggleTitleInventory() {
        titleInventoryVisible = !titleInventoryVisible;
        if (isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 170) renderAuraLarpMonsterUI(false);
    }

    function toggleFishIndex() {
        if (!isAuraLarpModeActive || activeLarpSubTab !== 'room' || activeRoomStep !== 220) return;
        fishIndexVisible = !fishIndexVisible;
        renderAuraLarpMonsterUI(false);
    }

    function selectTitle() {
        const s = initAuraLarpMonsterState();
        equipBestOwnedTitle(s);
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function awardRandomTitle() {
        const s = initAuraLarpMonsterState();
        const title = TITLE_CONFIG.find(item => item.id === s.pendingTitleId) || rollWeightedEntry(getTitleDropTable(s));
        s.pendingTitleId = null;
        s.titleCounts[title.id] = (s.titleCounts[title.id] || 0) + 1;
        s.titleOpenedTotal = (s.titleOpenedTotal || 0) + 1;
        s.lastOpenedTitleId = title.id;
        equipBestOwnedTitle(s);
        persistAuraLarpState(true);
        if (isAdvancedRoomLive(170)) renderAuraLarpMonsterUI(false);
    }

    function recycleMaterials() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        if (!canInteractWithRoom(180) || (s.recycleCooldownEndMs && now < s.recycleCooldownEndMs)) return;
        if (s.trash < RECYCLE_TRASH_COST || s.fireSnow < RECYCLE_FIRE_SNOW_COST) return;
        s.trash -= RECYCLE_TRASH_COST;
        s.fireSnow -= RECYCLE_FIRE_SNOW_COST;
        const recycledGain = RECYCLE_MATERIAL_GAIN;
        s.recycledMaterial = (s.recycledMaterial || 0) + recycledGain;
        s.totalRecycledMaterial = (s.totalRecycledMaterial || 0) + recycledGain;
        s.recycleCooldownEndMs = now + RECYCLE_COOLDOWN_MS;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function startAdvancedCraft(itemId) {
        const s = initAuraLarpMonsterState();
        const recipe = CRAFT_RECIPES.find(r => r.id === itemId);
        if (!recipe || !canInteractWithRoom(180) || s.craftingItemId || s.ownedCrafts[recipe.id]) return;
        if (recipe.requires && !recipe.requires.every(id => s.ownedCrafts[id])) return;
        if (s.recycledMaterial < recipe.materialCost) return;
        s.recycledMaterial -= recipe.materialCost;
        s.craftingItemId = recipe.id;
        s.craftingDurationSec = getAdvancedCraftDurationSec(recipe);
        s.craftingEndMs = getCurrentNowMs() + s.craftingDurationSec * 1000;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyMagicMultiplier() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(190)) return;
        const cost = getMagicMultUpgradeCost();
        if (s.magic < cost) return;
        s.magic -= cost;
        s.magicMultLvl = (s.magicMultLvl || 0) + 1;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyMagicLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(190)) return;
        const cost = getMagicLarpUpgradeCost();
        if (s.magic < cost) return;
        s.magic -= cost;
        s.magicLarpLvl = (s.magicLarpLvl || 0) + 1;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function spawnMagicParticle() {
        if (activeMagicParticles.length >= MAGIC_PARTICLE_MAX) return;
        const isLarge = Math.random() < (getLargeMagicChancePct() / 100);
        const item = { id: nextMagicParticleId++, xPct: Number((7 + Math.random() * 86).toFixed(2)), yPct: Number((13 + Math.random() * 72).toFixed(2)), isLarge };
        activeMagicParticles.push(item);
        const zone = document.getElementById('alm-magic-zone');
        if (zone) {
            const node = document.createElement('div');
            node.className = `alm-magic-particle${item.isLarge ? ' large' : ''}`;
            node.dataset.magicId = String(item.id);
            node.title = item.isLarge ? 'Велика частинка — x5 магії' : 'Частинка магії';
            node.style.left = `${item.xPct}%`;
            node.style.top = `${item.yPct}%`;
            node.textContent = '✦';
            zone.appendChild(node);
        }
        const count = document.getElementById('alm-magic-particle-count');
        if (count) count.textContent = `${activeMagicParticles.length}/3`;
    }

    function collectMagicParticle(id) {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(190)) return;
        const idx = activeMagicParticles.findIndex(item => item.id === Number(id));
        if (idx < 0) return;
        const [item] = activeMagicParticles.splice(idx, 1);
        const baseGain = getMagicMultiplier();
        // Розмір і множник визначаються при появі частинки, тож гравець бачить x5 наперед.
        const isLargeMagic = Boolean(item.isLarge);
        const gain = baseGain * (isLargeMagic ? 5 : 1);
        s.magic += gain;
        s.totalMagic += gain;
        s.magicConcentration = Math.max(0, (s.magicConcentration || 0) - 0.1);
        const zone = document.getElementById('alm-magic-zone');
        if (zone) {
            const node = zone.querySelector(`[data-magic-id="${id}"]`);
            if (node) node.remove();
            const pop = document.createElement('div');
            pop.className = 'alm-magic-pop';
            pop.style.left = `${item.xPct}%`;
            pop.style.top = `${item.yPct}%`;
            pop.textContent = `${isLargeMagic ? '💥 ВЕЛИКА! ' : ''}+${formatWholeNumber(gain)} ✨`;
            zone.appendChild(pop);
            setTimeout(() => { if (pop.parentNode) pop.remove(); }, 850);
        }
        const count = document.getElementById('alm-magic-particle-count');
        if (count) count.textContent = `${activeMagicParticles.length}/3`;
        updateAdvancedRoomDynamicHud();
        persistAuraLarpState(true);
    }

    function bindMagicZonePointerHandlers() {
        const zone = document.getElementById('alm-magic-zone');
        if (!zone) return;
        zone.addEventListener('pointerdown', event => {
            isPointerCollectingMagic = true;
            const particle = event.target.closest('.alm-magic-particle');
            if (particle) collectMagicParticle(particle.dataset.magicId);
        });
        zone.addEventListener('pointermove', event => {
            if (!isPointerCollectingMagic) return;
            const particle = document.elementFromPoint(event.clientX, event.clientY)?.closest('.alm-magic-particle');
            if (particle && zone.contains(particle)) collectMagicParticle(particle.dataset.magicId);
        });
        zone.addEventListener('pointerup', () => { isPointerCollectingMagic = false; });
        zone.addEventListener('pointercancel', () => { isPointerCollectingMagic = false; });
        zone.addEventListener('pointerleave', () => { isPointerCollectingMagic = false; });
    }

    function brewPotion(potionId) {
        const s = initAuraLarpMonsterState();
        const potion = POTION_CONFIG.find(p => p.id === potionId);
        if (!potion || !canInteractWithRoom(200)) return;
        if (getPotionLevel() < potion.requiredLvl || s.magic < potion.cost) return;

        const now = getCurrentNowMs();
        if (!Array.isArray(s.potionBrewQueue)) s.potionBrewQueue = [];
        // Якщо черга залишилася після відновлення старого збереження, спершу запускаємо її перший елемент.
        if (!s.potionBrewId && s.potionBrewQueue.length) startNextPotionFromQueue(s, now);

        const queueCapacity = getPotionQueueCapacity();
        if (s.potionBrewId && s.potionBrewQueue.length >= queueCapacity) return;

        s.magic -= potion.cost;
        if (s.potionBrewId) {
            // Оплата резервується одразу при додаванні: у черзі зберігається вже оплачене замовлення.
            s.potionBrewQueue.push(potion.id);
        } else {
            startPotionBrew(s, potion.id, now);
        }
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function usePotion(potionId) {
        const s = initAuraLarpMonsterState();
        const potion = POTION_CONFIG.find(p => p.id === potionId);
        if (!potion || !canInteractWithRoom(200) || !(s.potionInventory[potionId] > 0)) return;
        s.potionInventory[potionId]--;
        s.potionEffects[potion.effectKey] = potion.durationSec;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function rollFishCatch() {
        return rollWeightedEntry(FISH_CONFIG);
    }

    function castOrReelFishing() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(220)) return;
        const now = getCurrentNowMs();
        if (s.fishingPhase === 'waiting') {
            // Гравець може забрати вудочку в будь-який момент до клювання.
            s.fishingPhase = 'idle';
            s.fishBiteAtMs = null;
            s.fishBiteEndMs = null;
            s.lastFishMessage = '🎣 Вудочку забрано. Цього разу риба не клюнула.';
            persistAuraLarpState(true);
            renderAuraLarpMonsterUI(false);
            return;
        }
        if (s.fishingPhase === 'bite') {
            if (!s.fishBiteEndMs || now > s.fishBiteEndMs) return;
            const caught = rollFishCatch();
            if (!s.fishIndex || typeof s.fishIndex !== 'object') s.fishIndex = {};
            s.fishIndex[caught.id] = (Number(s.fishIndex[caught.id]) || 0) + 1;
            const indexMult = getFishIndexBonusMultiplier();
            const fishPotionMult = (s.potionEffects && s.potionEffects.fish > 0) ? 1.5 : 1;
            const baseAmount = caught.amount * getFishMultiplier() * indexMult * fishPotionMult;
            const isLargeFish = Math.random() < (getLargeFishChancePct() / 100);
            const amount = baseAmount * (isLargeFish ? 5 : 1);
            s.fish += amount;
            s.totalFish += amount;
            s.fishConcentration = Math.max(0, (s.fishConcentration || 0) - 2);
            s.lastFishMessage = `${caught.icon} Спіймано: ${caught.name}! ${isLargeFish ? '💥 ВЕЛИКА РИБА! ' : ''}+${formatWholeNumber(amount)} риби (індекс x${indexMult.toFixed(2)})`;
            s.fishingPhase = 'idle';
            s.fishBiteAtMs = null;
            s.fishBiteEndMs = null;
            persistAuraLarpState(true);
            renderAuraLarpMonsterUI(false);
            syncLarpLeaderboard(true);
            return;
        }
        const [minSec, maxSec] = getFishingBiteRange();
        const waitSec = minSec + Math.random() * (maxSec - minSec);
        s.fishingPhase = 'waiting';
        s.fishBiteAtMs = now + waitSec * 1000;
        s.fishBiteEndMs = null;
        s.lastFishMessage = '🎣 Вудочка закинута. Коли риба клюне, з’явиться сигнал!';
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFishMultiplier() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(220)) return;
        const cost = getFishMultUpgradeCost();
        if (s.fish < cost) return;
        s.fish -= cost;
        s.fishMultLvl = (s.fishMultLvl || 0) + 1;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function buyFishLarpUpgrade() {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(220)) return;
        const cost = getFishLarpUpgradeCost();
        if (s.fish < cost) return;
        s.fish -= cost;
        s.fishLarpLvl = (s.fishLarpLvl || 0) + 1;
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
    }

    function updateAdvancedRoomLogic(dtSeconds, now) {
        const s = initAuraLarpMonsterState();
        let needsRender = false;
        let shouldSave = false;

        // Автоматичне відкривання не залежить від вкладки чи вибраної кімнати.
        // Воно зупиняється лише тоді, коли персонаж фактично ступив на іншу сходинку.
        if (s.titleAutoOpen && !isPlayerOnTitleStair()) {
            s.titleAutoOpen = false;
            shouldSave = true;
        }
        if ((s.titleOpenRemainingSec || 0) > 0) {
            getPendingTitle(s); // сумісність зі збереженнями, створеними до появи pendingTitleId
            s.titleOpenRemainingSec = Math.max(0, s.titleOpenRemainingSec - dtSeconds);
            if (s.titleOpenRemainingSec <= 0) {
                awardRandomTitle();
                needsRender = isAdvancedRoomLive(170);
                shouldSave = true;
            }
        }
        if (s.titleAutoOpen && isPlayerOnTitleStair() && (s.titleOpenRemainingSec || 0) <= 0) {
            if (s.larp >= TITLE_OPEN_COST) {
                s.larp = Number((s.larp - TITLE_OPEN_COST).toFixed(4));
                s.pendingTitleId = rollWeightedEntry(getTitleDropTable(s)).id;
                s.titleOpenRemainingSec = getTitleOpeningDuration();
                shouldSave = true;
            } else {
                s.titleAutoOpen = false;
                shouldSave = true;
            }
        }

        // Крафт та варіння рахуються через серверний час і можуть завершитися, поки гравець у іншій кімнаті.
        if (s.craftingItemId && s.craftingEndMs && now >= s.craftingEndMs) {
            const recipe = CRAFT_RECIPES.find(r => r.id === s.craftingItemId);
            if (recipe) s.ownedCrafts[recipe.id] = true;
            s.craftingItemId = null;
            s.craftingEndMs = null;
            s.craftingDurationSec = null;
            shouldSave = true;
            needsRender = isAdvancedRoomLive(180);
        }
        // Захист від черги, що лишилася без активного варіння після відновлення збереження.
        if (!s.potionBrewId && Array.isArray(s.potionBrewQueue) && s.potionBrewQueue.length) {
            if (startNextPotionFromQueue(s, now)) {
                shouldSave = true;
                needsRender = isAdvancedRoomLive(200);
            }
        }
        if (s.potionBrewId && s.potionBrewEndMs && now >= s.potionBrewEndMs) {
            const potionId = s.potionBrewId;
            s.potionInventory[potionId] = (s.potionInventory[potionId] || 0) + 1;
            s.potionsBrewedTotal = (s.potionsBrewedTotal || 0) + 1;
            s.potionBrewId = null;
            s.potionBrewEndMs = null;
            s.potionBrewDurationSec = null;
            // Після завершення одразу запускається наступне оплачене зілля з черги.
            startNextPotionFromQueue(s, now);
            shouldSave = true;
            needsRender = isAdvancedRoomLive(200);
        }

        // Ефекти зіль ідуть лише під час відкритої гри: значення зменшується реальними online-тіками.
        Object.keys(s.potionEffects || {}).forEach(key => {
            if (s.potionEffects[key] > 0) {
                const secondsBefore = Math.ceil(s.potionEffects[key]);
                s.potionEffects[key] = Math.max(0, s.potionEffects[key] - dtSeconds);
                if (Math.ceil(s.potionEffects[key]) !== secondsBefore) shouldSave = true;
                if (s.potionEffects[key] <= 0 && isAdvancedRoomLive(200)) needsRender = true;
            }
        });

        // Концентрація магії: +1% за 20 сек; зілля прискорює відновлення у 2 рази.
        const magicRegenMult = (s.potionEffects && s.potionEffects.magicConcentration > 0) ? 2 : 1;
        if ((s.magicConcentration || 0) < 100) {
            const before = s.magicConcentration;
            s.magicConcentration = Math.min(100, s.magicConcentration + dtSeconds * magicRegenMult / 20);
            if (Math.floor(before) !== Math.floor(s.magicConcentration)) shouldSave = true;
        }
        if ((s.fishConcentration || 0) < 100) {
            const before = s.fishConcentration;
            s.fishConcentration = Math.min(100, s.fishConcentration + dtSeconds / 20);
            if (Math.floor(before) !== Math.floor(s.fishConcentration)) shouldSave = true;
        }

        // Не більше трьох магічних частинок на зоні.
        if (isAdvancedRoomLive(190)) {
            if (activeMagicParticles.length >= MAGIC_PARTICLE_MAX) {
                magicSpawnAccumSec = 0;
            } else {
                const interval = getMagicSpawnInterval();
                magicSpawnAccumSec += dtSeconds;
                let spawned = 0;
                while (magicSpawnAccumSec >= interval && activeMagicParticles.length < MAGIC_PARTICLE_MAX && spawned < 12) {
                    magicSpawnAccumSec -= interval;
                    spawnMagicParticle();
                    spawned++;
                }
            }
        } else {
            magicSpawnAccumSec = 0;
        }

        // Клювання триває рівно 1.2 секунди.
        if (s.fishingPhase === 'waiting' && s.fishBiteAtMs && now >= s.fishBiteAtMs) {
            s.fishingPhase = 'bite';
            s.fishBiteEndMs = now + 1200;
            s.lastFishMessage = '❗❗ КЛЮЄ! Натисніть кнопку підсікання за 1.2 секунди!';
            shouldSave = true;
            needsRender = isAdvancedRoomLive(220);
        } else if (s.fishingPhase === 'bite' && s.fishBiteEndMs && now > s.fishBiteEndMs) {
            s.fishingPhase = 'idle';
            s.fishBiteAtMs = null;
            s.fishBiteEndMs = null;
            s.lastFishMessage = 'Риба зірвалася… Спробуйте ще раз.';
            shouldSave = true;
            needsRender = isAdvancedRoomLive(220);
        }

        if (shouldSave) persistAuraLarpState(false);
        return needsRender;
    }

    function updateAdvancedRoomDynamicHud() {
        const s = initAuraLarpMonsterState();
        const now = getCurrentNowMs();
        const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        const setDisabled = (id, disabled) => { const el = document.getElementById(id); if (el) el.disabled = Boolean(disabled); };

        if (activeRoomStep === 170) {
            setText('alm-title-total', formatWholeNumber(s.titleOpenedTotal || 0));
            const best = getBestOwnedTitleMultiplier();
            setText('alm-title-best', best ? `x${best.toFixed(2)}` : '—');
            const active = TITLE_CONFIG.find(t => t.id === s.activeTitleId);
            setText('alm-title-active', active ? `x${active.mult.toFixed(2)}` : 'Немає');
            const duration = getTitleOpeningDuration();
            const remaining = s.titleOpenRemainingSec || 0;
            const icon = document.getElementById('alm-title-open-icon');
            const status = document.getElementById('alm-title-open-status');
            const bar = document.getElementById('alm-title-open-progress');
            const pendingTitle = remaining > 0 ? getPendingTitle(s) : null;
            if (icon) {
                icon.classList.toggle('rolling', remaining > 0);
                icon.textContent = remaining > 0 ? (pendingTitle ? pendingTitle.icon : '🎴') : (active ? active.icon : '🎁');
            }
            if (status) status.textContent = remaining > 0 ? `Відкривається: ${pendingTitle ? pendingTitle.name : 'титул'}…` : (s.titleAutoOpen ? 'Автоматичне відкривання активне' : (s.lastOpenedTitleId ? `✅ Отримано: ${TITLE_CONFIG.find(t => t.id === s.lastOpenedTitleId)?.name || 'титул'}!` : 'Готово до відкривання'));
            if (bar) bar.style.width = `${remaining > 0 ? Math.max(0, Math.min(100, (1 - remaining / duration) * 100)) : 0}%`;
            setText('alm-title-open-time', `${duration.toFixed(1)} сек`);
            setDisabled('alm-title-open-one', !canInteractWithRoom(170) || remaining > 0 || s.larp < TITLE_OPEN_COST);
            const auto = document.getElementById('alm-title-auto');
            if (auto) { auto.disabled = !s.titleAutoOpen && (!canInteractWithRoom(170) || s.larp < TITLE_OPEN_COST); auto.textContent = s.titleAutoOpen ? '⏹ Зупинити авто' : '🔁 Авто'; }
        } else if (activeRoomStep === 180) {
            setText('alm-recycle-trash', formatTrashValue(s.trash));
            setText('alm-recycle-fire-snow', formatFireSnowValue(s.fireSnow));
            setText('alm-recycled-material', formatWholeNumber(s.recycledMaterial));
            const cd = s.recycleCooldownEndMs && now < s.recycleCooldownEndMs ? (s.recycleCooldownEndMs - now) / 1000 : 0;
            const recycleBtn = document.getElementById('alm-recycle-btn');
            if (recycleBtn) { recycleBtn.disabled = !canInteractWithRoom(180) || cd > 0 || s.trash < RECYCLE_TRASH_COST || s.fireSnow < RECYCLE_FIRE_SNOW_COST; recycleBtn.textContent = cd ? `⏳ ${cd.toFixed(1)} сек` : 'Переробити'; }
            const craftTimer = document.getElementById('alm-craft-timer');
            if (craftTimer && s.craftingEndMs) craftTimer.textContent = `Залишилось: ${formatAdvancedDuration((s.craftingEndMs - now) / 1000)}`;
            const craftBar = document.getElementById('alm-craft-progress');
            const recipe = CRAFT_RECIPES.find(r => r.id === s.craftingItemId);
            const craftDuration = recipe ? (Number(s.craftingDurationSec) > 0 ? Number(s.craftingDurationSec) : recipe.craftSec) : 0;
            if (craftBar && recipe && s.craftingEndMs && craftDuration > 0) craftBar.style.width = `${Math.max(0, Math.min(100, (1 - (s.craftingEndMs - now) / (craftDuration * 1000)) * 100))}%`;
        } else if (activeRoomStep === 190) {
            setText('alm-magic-balance', formatWholeNumber(s.magic));
            setText('alm-magic-total', formatWholeNumber(s.totalMagic));
            setText('alm-magic-concentration', `${s.magicConcentration.toFixed(1)}%`);
            setText('alm-magic-particle-count', `${activeMagicParticles.length}/3`);

            const magicMult = getMagicMultiplier();
            const magicLarpMult = getMagicLarpMultiplier();
            const magicMultCost = getMagicMultUpgradeCost();
            const magicLarpCost = getMagicLarpUpgradeCost();
            setText('alm-magic-mult-current', `x${magicMult} магії`);
            setText('alm-magic-mult-next', `Рівень ${s.magicMultLvl || 0}; наступне: x${magicMult + 1}`);
            setText('alm-magic-mult-cost', `Ціна: ${formatWholeNumber(magicMultCost)} магії`);
            setText('alm-magic-larp-current', `x${magicLarpMult.toFixed(2)} ларпів`);
            setText('alm-magic-larp-next', `Рівень ${s.magicLarpLvl || 0}; наступне: x${(magicLarpMult + 0.1).toFixed(2)}`);
            setText('alm-magic-larp-cost', `Ціна: ${formatWholeNumber(magicLarpCost)} магії`);
            setDisabled('alm-magic-mult-upgrade-btn', !canInteractWithRoom(190) || s.magic < magicMultCost);
            setDisabled('alm-magic-larp-upgrade-btn', !canInteractWithRoom(190) || s.magic < magicLarpCost);
        } else if (activeRoomStep === 200) {
            setText('alm-potion-magic', formatWholeNumber(s.magic));
            setText('alm-potions-total', formatWholeNumber(s.potionsBrewedTotal));
            setText('alm-potion-level', `${getPotionLevel()}/7`);
            const timer = document.getElementById('alm-potion-brew-timer');
            if (timer && s.potionBrewEndMs) timer.textContent = `Залишилось: ${formatAdvancedDuration((s.potionBrewEndMs - now) / 1000)}`;
            const bar = document.getElementById('alm-potion-brew-progress');
            const recipe = POTION_CONFIG.find(p => p.id === s.potionBrewId);
            const activeBrewDuration = Number(s.potionBrewDurationSec) > 0
                ? Number(s.potionBrewDurationSec)
                : (recipe ? getAdvancedPotionBrewDurationSec(recipe) : 0);
            if (bar && recipe && s.potionBrewEndMs && activeBrewDuration > 0) {
                bar.style.width = `${Math.max(0, Math.min(100, (1 - (s.potionBrewEndMs - now) / (activeBrewDuration * 1000)) * 100))}%`;
            }
            POTION_CONFIG.forEach(p => {
                const effectEl = document.getElementById(`alm-potion-effect-${p.id}`);
                if (!effectEl) return;
                if ((s.potionEffects[p.effectKey] || 0) > 0) effectEl.textContent = `${p.icon} ${p.name} — ${formatAdvancedDuration(s.potionEffects[p.effectKey])}`;
                else effectEl.remove();
            });
        } else if (activeRoomStep === 210) {
            setText('alm-achievement-total', `x${getAchievementBonusMultiplier().toFixed(4)}`);
        } else if (activeRoomStep === 220) {
            setText('alm-fish-balance', formatWholeNumber(s.fish));
            setText('alm-fish-total', formatWholeNumber(s.totalFish));
            setText('alm-fish-concentration', `${s.fishConcentration.toFixed(1)}%`);
            const button = document.getElementById('alm-fishing-action');
            const caption = document.getElementById('alm-fishing-caption');
            const msg = document.getElementById('alm-fishing-message');
            const pond = document.getElementById('alm-fishing-pond');
            const effect = document.getElementById('alm-fishing-bite-effect');
            if (button) {
                button.disabled = !canInteractWithRoom(220);
                button.textContent = s.fishingPhase === 'bite' ? '⚡ КЛЮЄ! ПІДСІКАЙ!' : s.fishingPhase === 'waiting' ? '🎣 Забрати вудочку' : '🎣 Закинути вудочку';
                button.classList.toggle('bite-button', s.fishingPhase === 'bite');
            }
            if (pond) pond.classList.toggle('is-biting', s.fishingPhase === 'bite');
            if (effect) effect.style.display = s.fishingPhase === 'bite' ? 'block' : 'none';
            if (caption) caption.textContent = s.fishingPhase === 'bite' ? `ПІДСІКАЙ! ${(Math.max(0, (s.fishBiteEndMs - now) / 1000)).toFixed(1)} сек` : s.fishingPhase === 'waiting' ? 'Поплавок на воді…' : 'Закиньте вудочку та дочекайтеся клювання';
            if (msg) msg.textContent = s.lastFishMessage || '';
        }
    }

    function renderAdvancedRoomLeaderboards() {
        const s = initAuraLarpMonsterState();
        if (activeRoomStep === 170) {
            renderAdvancedRoomLeaderboard('alm-title-total-lb-list', 'totalTitles', s.titleOpenedTotal || 0, value => formatWholeNumber(value));
            // Сортування залишається за числовим множником, але в топі показуємо назву титулу.
            renderAdvancedRoomLeaderboard('alm-title-best-lb-list', 'bestTitleMult', getBestOwnedTitleMultiplier(), value => value > 0 ? `x${Number(value).toFixed(2)}` : '—');
        } else if (activeRoomStep === 190) {
            renderAdvancedRoomLeaderboard('alm-magic-lb-list', 'totalMagic', s.totalMagic || s.magic || 0, value => `✨ ${formatWholeNumber(value)}`);
        } else if (activeRoomStep === 200) {
            renderAdvancedRoomLeaderboard('alm-potion-lb-list', 'totalPotionsBrewed', s.potionsBrewedTotal || 0, value => `🧪 ${formatWholeNumber(value)}`);
        } else if (activeRoomStep === 220) {
            renderAdvancedRoomLeaderboard('alm-fish-lb-list', 'totalFish', s.totalFish || s.fish || 0, value => `🐟 ${formatWholeNumber(value)}`);
            renderRarestFishLeaderboard();
        } else if (activeRoomStep === 240) {
            renderAdvancedRoomLeaderboard('alm-cat-mice-lb-list', 'totalMiceCollected', s.totalMiceCollected || 0, value => `🐭 ${formatWholeNumber(value)}`);
        } else if (activeRoomStep === 250) {
            renderAdvancedRoomLeaderboard('alm-quest-tokens-lb-list', 'totalQuestTokensCollected', s.totalQuestTokensCollected || 0, value => `🪙 ${formatWholeNumber(value)}`);
        }
    }

    // ==========================================================
    // ДОДАТКОВІ КІМНАТИ 230–260: ФРУКТИ, КОТИ, ЩОДЕННІ КВЕСТИ, БОНУСИ
    // ==========================================================
    const ROOM230_SPAWN_BASE = 1.5;
    const ROOM230_CAPACITY_BASE = 30;
    const ROOM230_SPAWN_COST = 100e15; // 100 Qa — перша прокачка
    const ROOM230_SPACE_COST = 5e15; // 5 Qa
    const ROOM230_RARE_COST = 20000; // vitamins
    const CAT_EGG_COST = 500;
    const CAT_SLOT_COSTS = [500e15, 2e18, 5e18]; // 500 Qa, 2 Qi, 5 Qi
    const CAT_LARP_BASE_COST = 20;
    const CAT_LARP_COST_SCALE = 1.1;
    const QUEST_EXTRA_COST = 2.5e18; // 2.5 Qi
    const QUEST_LARP_BASE_COST = 15;
    const LARGE_MAGIC_BASE_COST = 40e15; // 40 Qa
    const LARGE_FISH_BASE_COST = 60e15; // 60 Qa

    const CAT_CONFIG = [
        { id: 'cat1', name: 'Мурчик-Щасливчик', icon: '🐈', fish: 40, duration: 15*60, min: 1, max: 4, odds: 'решта шансів' },
        { id: 'cat2', name: 'Пухнастик', icon: '🐈‍⬛', fish: 30, duration: 5*60, min: 1, max: 3, odds: '1/7', denominator: 7 },
        { id: 'cat3', name: 'Тигрик', icon: '🐅', fish: 150, duration: 30*60, min: 4, max: 9, odds: '1/10', denominator: 10 },
        { id: 'cat4', name: 'Капітан Вус', icon: '🧢🐱', fish: 800, duration: 2*3600, min: 13, max: 18, odds: '1/12', denominator: 12 },
        { id: 'cat5', name: 'Барон Котолап', icon: '🎩🐈', fish: 1000, duration: 7*3600, min: 19, max: 23, odds: '1/15', denominator: 15 },
        { id: 'cat6', name: 'Шторм', icon: '🌩️🐈', fish: 500, duration: 3600, min: 15, max: 21, odds: '1/20', denominator: 20 },
        { id: 'cat7', name: 'Рибний Магнат', icon: '🐟🐈', fish: 2300, duration: 2*3600, min: 18, max: 62, odds: '1/25', denominator: 25 },
        { id: 'cat8', name: 'Нічний Мандрівник', icon: '🌙🐈', fish: 1500, duration: 21*3600, min: 55, max: 75, odds: '1/30', denominator: 30 },
        { id: 'cat9', name: 'Жвавчик', icon: '⚡🐈', fish: 1200, duration: 45*60, min: 25, max: 32, odds: '1/35', denominator: 35 },
        { id: 'cat10', name: 'Турбо-Мур', icon: '🚀🐈', fish: 750, duration: 8*60, min: 9, max: 12, odds: '1/40', denominator: 40 },
        { id: 'cat11', name: 'Король Вусів', icon: '👑🐈', fish: 5000, duration: 5*3600, min: 80, max: 110, odds: '1/45', denominator: 45 },
        { id: 'cat12', name: 'Космокіт', icon: '🪐🐈', fish: 1400, duration: 3600, min: 36, max: 50, odds: '1/50', denominator: 50 }
    ];
    const CAT_REMAINDER_CHANCE = 1 - CAT_CONFIG.slice(1).reduce((sum, cat) => sum + 1 / cat.denominator, 0);

    const DAILY_QUEST_POOL = [
        { id:'snow100', title:'Добути 100 млн сніжинок', metric:'snow', target:100e6, reward:10 },
        { id:'snow150', title:'Добути 150 млн сніжинок', metric:'snow', target:150e6, reward:12 },
        { id:'snow200', title:'Добути 200 млн сніжинок', metric:'snow', target:200e6, reward:14 },
        { id:'trash3', title:'Добути 3 млн сміття', metric:'trash', target:3e6, reward:10 },
        { id:'trash5', title:'Добути 5 млн сміття', metric:'trash', target:5e6, reward:12 },
        { id:'trash7', title:'Добути 7 млн сміття', metric:'trash', target:7e6, reward:14 },
        { id:'rooster3', title:'Вбити 3 когутів', metric:'roosters', target:3, reward:10 },
        { id:'rooster5', title:'Вбити 5 когутів', metric:'roosters', target:5, reward:12 },
        { id:'rooster7', title:'Вбити 7 когутів', metric:'roosters', target:7, reward:14 },
        { id:'goldrooster', title:'Вбити 1 золотого когута', metric:'goldRoosters', target:1, reward:15 },
        { id:'vit100', title:'Добути 100 тис. вітамінів', metric:'vitamins', target:100e3, reward:10 },
        { id:'vit150', title:'Добути 150 тис. вітамінів', metric:'vitamins', target:150e3, reward:12 },
        { id:'vit200', title:'Добути 200 тис. вітамінів', metric:'vitamins', target:200e3, reward:14 },
        { id:'stone300', title:'Добути 300 тис. каменю', metric:'stone', target:300e3, reward:10 },
        { id:'stone450', title:'Добути 450 тис. каменю', metric:'stone', target:450e3, reward:12 },
        { id:'stone600', title:'Добути 600 тис. каменю', metric:'stone', target:600e3, reward:14 },
        { id:'orangutan', title:'Вбити орангутанга', metric:'orangutans', target:1, reward:15 },
        { id:'titles2000', title:'Відкрити 2 000 титулів', metric:'titles', target:2000, reward:10 },
        { id:'titles3500', title:'Відкрити 3 500 титулів', metric:'titles', target:3500, reward:12 },
        { id:'titles5000', title:'Відкрити 5 000 титулів', metric:'titles', target:5000, reward:14 },
        { id:'eternal', title:'Вибити титул «Вічний»', metric:'eternal', target:1, reward:15 },
        { id:'astral', title:'Вибити титул «Посланець Космосу»', metric:'astral', target:1, reward:17 },
        { id:'magic80', title:'Зібрати 80 тис. магії', metric:'magic', target:80e3, reward:11 },
        { id:'magic120', title:'Зібрати 120 тис. магії', metric:'magic', target:120e3, reward:12 },
        { id:'magic180', title:'Зібрати 180 тис. магії', metric:'magic', target:180e3, reward:14 },
        { id:'fish3000', title:'Впіймати 3 000 риби', metric:'fish', target:3000, reward:11 },
        { id:'fish5000', title:'Впіймати 5 000 риби', metric:'fish', target:5000, reward:12 },
        { id:'fish7500', title:'Впіймати 7 500 риби', metric:'fish', target:7500, reward:14 },
        { id:'ruby', title:'Впіймати рубінову піранью', metric:'ruby', target:1, reward:16 },
        { id:'salmon', title:'Впіймати королівського лосося', metric:'salmon', target:1, reward:18 }
    ];

    let activeMergeItems230 = [];
    let nextMerge230Id = 1;
    let merge230SpawnAccumSec = 0;
    let draggingMerge230Id = null;
    let catPickerSlotIndex = null;
    // Захист від повторного отримання нагороди за одне й те саме полювання.
    const catCollectionLocks = new Set();
    let addedAudioContext = null;

    function ensureAddedContentState(s) {
        const defaults = {
            savedMergeItems230: [], room230SpawnLvl: 0, room230SpaceLvl: 0,
            room230RareTargetLevel: 3, room230RareChancePct: 0, room230RareUpgradeCount: 0, room230GuaranteedLevel: 1,
            catEggActive: false, catEggHits: 0, catInventory: {}, goldCatInventory: {}, catSlots: [null, null],
            catSlotCount: 2, mice: 0, catLarpLvl: 0,
            questTokens: 0, questExtraSlotUnlocked: false, questLarpLvl: 0,
            dailyQuestDayKey: '', dailyQuestSnapshot: null, dailyQuests: [],
            largeMagicChanceLvl: 0, largeFishChanceLvl: 0
        };
        Object.keys(defaults).forEach(key => { if (s[key] === undefined || s[key] === null) s[key] = defaults[key]; });
        s.room230SpawnLvl = Math.min(5, Math.max(0, Math.floor(Number(s.room230SpawnLvl) || 0)));
        s.room230SpaceLvl = Math.min(20, Math.max(0, Math.floor(Number(s.room230SpaceLvl) || 0)));
        s.room230RareTargetLevel = Math.max(3, Math.floor(Number(s.room230RareTargetLevel) || 3));
        s.room230RareChancePct = Math.max(0, Math.min(100, Number(s.room230RareChancePct) || 0));
        s.room230RareUpgradeCount = Math.max(0, Math.floor(Number(s.room230RareUpgradeCount) || 0));
        s.room230GuaranteedLevel = Math.max(1, Math.floor(Number(s.room230GuaranteedLevel) || 1));
        s.catEggActive = Boolean(s.catEggActive);
        s.catEggHits = Math.min(4, Math.max(0, Math.floor(Number(s.catEggHits) || 0)));
        s.catInventory = s.catInventory && typeof s.catInventory === 'object' ? s.catInventory : {};
        s.goldCatInventory = s.goldCatInventory && typeof s.goldCatInventory === 'object' ? s.goldCatInventory : {};
        CAT_CONFIG.forEach(cat => {
            s.catInventory[cat.id] = Math.max(0, Math.floor(Number(s.catInventory[cat.id]) || 0));
            s.goldCatInventory[cat.id] = Math.max(0, Math.floor(Number(s.goldCatInventory[cat.id]) || 0));
        });
        s.catSlots = Array.isArray(s.catSlots) ? s.catSlots.slice(0, 5) : [null, null];
        while (s.catSlots.length < 5) s.catSlots.push(null);
        s.catSlotCount = Math.min(5, Math.max(2, Math.floor(Number(s.catSlotCount) || 2)));
        s.catSlots = s.catSlots.map((slot, index) => {
            if (!slot || !CAT_CONFIG.some(cat => cat.id === slot.catId)) return null;
            let status = ['hungry','searching','ready'].includes(slot.status) ? slot.status : 'hungry';
            const endMs = Number(slot.searchEndMs);
            let pendingMice = Math.max(0, Math.floor(Number(slot.pendingMice) || 0));
            let huntId = Math.max(0, Math.floor(Number(slot.huntId) || 0));
            const claimedHuntId = Math.max(0, Math.floor(Number(slot.claimedHuntId) || 0));

            // Нормалізуємо стани, щоб нагорода не залишалася доступною після отримання.
            if (status === 'hungry') {
                pendingMice = 0;
            } else if (status === 'searching') {
                pendingMice = 0;
                if (!Number.isFinite(endMs) || endMs <= 0) status = 'hungry';
            } else if (pendingMice <= 0) {
                status = 'hungry';
            }

            // Міграція котів, які вже полювали до додавання захисту від повторного збору.
            if (!huntId && (status === 'searching' || status === 'ready')) {
                huntId = Math.max(1, Number.isFinite(endMs) && endMs > 0 ? Math.floor(endMs) : Date.now() + index);
            }

            return {
                catId: slot.catId,
                gold: Boolean(slot.gold),
                status,
                searchEndMs: status === 'searching' && Number.isFinite(endMs) && endMs > 0 ? endMs : null,
                pendingMice,
                huntId,
                claimedHuntId
            };
        });
        s.mice = Math.max(0, Number(s.mice) || 0);
        // Одноразова міграція старих збережень: баланс на момент оновлення стає стартовим підсумком.
        if (!Number.isFinite(Number(s.totalMiceCollected))) s.totalMiceCollected = s.mice;
        s.totalMiceCollected = Math.max(0, Number(s.totalMiceCollected) || 0);
        s.catLarpLvl = Math.max(0, Math.floor(Number(s.catLarpLvl) || 0));
        s.questTokens = Math.max(0, Number(s.questTokens) || 0);
        if (!Number.isFinite(Number(s.totalQuestTokensCollected))) s.totalQuestTokensCollected = s.questTokens;
        s.totalQuestTokensCollected = Math.max(0, Number(s.totalQuestTokensCollected) || 0);
        s.questExtraSlotUnlocked = Boolean(s.questExtraSlotUnlocked);
        s.questLarpLvl = Math.max(0, Math.floor(Number(s.questLarpLvl) || 0));
        s.dailyQuests = Array.isArray(s.dailyQuests) ? s.dailyQuests.slice(0, 4).map(q => {
            if (!q || typeof q !== 'object') return q;
            // У старій версії завершений квест уже автоматично видавав нагороду.
            // Не дозволяємо повторно забрати такі старі винагороди після оновлення.
            return { ...q, claimed: q.claimed === undefined ? Boolean(q.completed) : Boolean(q.claimed) };
        }) : [];
        s.dailyQuestSnapshot = s.dailyQuestSnapshot && typeof s.dailyQuestSnapshot === 'object' ? s.dailyQuestSnapshot : null;
        s.largeMagicChanceLvl = Math.min(50, Math.max(0, Math.floor(Number(s.largeMagicChanceLvl) || 0)));
        s.largeFishChanceLvl = Math.min(50, Math.max(0, Math.floor(Number(s.largeFishChanceLvl) || 0)));
        if (!Number.isFinite(Number(s.totalRecycledMaterial))) s.totalRecycledMaterial = Math.max(0, Number(s.recycledMaterial) || 0);
        s.totalRecycledMaterial = Math.max(Number(s.recycledMaterial) || 0, Number(s.totalRecycledMaterial) || 0);
        s.savedMergeItems230 = Array.isArray(s.savedMergeItems230) ? s.savedMergeItems230.filter(it => it && Number.isFinite(Number(it.xPct)) && Number.isFinite(Number(it.yPct)) && Number(it.level) >= 1).slice(0, 50) : [];
    }

    function restoreRoom230MergeItems(s) {
        if (activeMergeItems230.length === 0 && Array.isArray(s.savedMergeItems230) && s.savedMergeItems230.length) {
            activeMergeItems230 = s.savedMergeItems230.map(it => ({ id: nextMerge230Id++, xPct: Number(it.xPct), yPct: Number(it.yPct), level: Math.min(999, Math.max(1, Math.floor(Number(it.level) || 1))) }));
        }
    }

    function playAddedSound(kind = 'click') {
        try {
            const AudioCtor = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtor) return;
            if (!addedAudioContext) addedAudioContext = new AudioCtor();
            const ctx = addedAudioContext;
            if (ctx.state === 'suspended') ctx.resume();
            const presets = {
                click: [520, 0.035, 'sine'], success: [880, 0.12, 'triangle'],
                merge: [660, 0.09, 'sine'], hatch: [1040, 0.22, 'triangle'],
                collect: [740, 0.12, 'sine'], quest: [980, 0.18, 'triangle'],
                error: [180, 0.10, 'square']
            };
            const [freq, duration, type] = presets[kind] || presets.click;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            if (kind === 'hatch' || kind === 'quest') osc.frequency.exponentialRampToValueAtTime(freq * 1.45, ctx.currentTime + duration);
            gain.gain.setValueAtTime(0.0001, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(); osc.stop(ctx.currentTime + duration + 0.02);
        } catch (e) {}
    }

    function getAddedLarpMultiplier() {
        const s = initAuraLarpMonsterState();
        const catMult = 1 + Math.max(0, s.catLarpLvl || 0) * 0.05;
        const questMult = 1 + Math.max(0, s.questLarpLvl || 0) * 0.05;
        return Number((catMult * questMult).toFixed(4));
    }

    function getRoom230SpawnInterval() { const s = initAuraLarpMonsterState(); return Math.max(0.5, ROOM230_SPAWN_BASE - (s.room230SpawnLvl || 0) * 0.1); }
    function getRoom230Capacity() { const s = initAuraLarpMonsterState(); return ROOM230_CAPACITY_BASE + (s.room230SpaceLvl || 0); }
    function getRoom230SpawnCost() { const s = initAuraLarpMonsterState(); return Math.round(ROOM230_SPAWN_COST * Math.pow(1.6, s.room230SpawnLvl || 0)); }
    function getRoom230SpaceCost() { const s = initAuraLarpMonsterState(); return Math.round(ROOM230_SPACE_COST * Math.pow(1.35, s.room230SpaceLvl || 0)); }
    function getRoom230RareCost() { const s = initAuraLarpMonsterState(); return Math.round(ROOM230_RARE_COST * Math.pow(1.1, s.room230RareUpgradeCount || 0)); }
    function getRoom230GuaranteedLevel() {
        const s = initAuraLarpMonsterState();
        const base = (s.room230SpawnLvl >= 5 && s.room230SpaceLvl >= 20) ? 2 : 1;
        return Math.max(base, s.room230GuaranteedLevel || 1);
    }

    // Прокачка шансу помідорів із кімнати 70 діє і на спавн у кімнаті 230.
    // При 100% усі огірки замінюються помідорами; до 100% діє відповідний шанс.
    function getRoom230EffectiveGuaranteedLevel() {
        const room230Level = getRoom230GuaranteedLevel();
        const room70Level = getMergeLv2ChancePct() >= 100 ? 2 : 1;
        return Math.max(room230Level, room70Level);
    }
    function getLargeMagicChancePct() { const s = initAuraLarpMonsterState(); return Math.min(50, (s.largeMagicChanceLvl || 0)); }
    function getLargeFishChancePct() { const s = initAuraLarpMonsterState(); return Math.min(50, (s.largeFishChanceLvl || 0)); }
    function getLargeMagicChanceCost() { const s = initAuraLarpMonsterState(); return Math.round(LARGE_MAGIC_BASE_COST * Math.pow(1.12, s.largeMagicChanceLvl || 0)); }
    function getLargeFishChanceCost() { const s = initAuraLarpMonsterState(); return Math.round(LARGE_FISH_BASE_COST * Math.pow(1.14, s.largeFishChanceLvl || 0)); }

    function cleanMergeItemsBelow(items, minLevel, zoneId) {
        const removed = items.filter(item => item.level < minLevel);
        if (!removed.length) return false;
        const ids = new Set(removed.map(item => item.id));
        for (let i = items.length - 1; i >= 0; i--) if (ids.has(items[i].id)) items.splice(i, 1);
        const zone = document.getElementById(zoneId);
        if (zone) removed.forEach(item => { const el = zone.querySelector(`[data-merge-id="${item.id}"]`); if (el) el.remove(); });
        return true;
    }

    function makeMergeDomItem(item, zone) {
        const meta = getMergeMetaByLevel(item.level);
        const el = document.createElement('div');
        el.className = 'alm-merge-item';
        el.dataset.mergeId = String(item.id);
        el.style.left = `${item.xPct}%`;
        el.style.top = `${item.yPct}%`;
        el.innerHTML = `<span class="alm-merge-emoji">${meta.icon}</span><span class="alm-merge-lvl-badge">Lv.${item.level}</span>`;
        zone.appendChild(el);
    }

    function spawnRoom230Fruit() {
        const s = initAuraLarpMonsterState();
        const cap = getRoom230Capacity();
        if (activeMergeItems230.length >= cap) return false;
        const guaranteed = getRoom230EffectiveGuaranteedLevel();
        let level = guaranteed;

        // Та сама прокачка з кімнати 70: шанс Lv.2 (помідора) замість Lv.1 (огірка).
        // Якщо кімната 230 вже гарантує Lv.2 або вище, нижчий фрукт не спавниться.
        const tomatoChance = getMergeLv2ChancePct();
        if (guaranteed < 2 && tomatoChance > 0 && Math.random() < tomatoChance / 100) level = 2;

        const rareChance = Math.max(0, Math.min(100, Number(s.room230RareChancePct) || 0));
        if (s.room230RareTargetLevel > guaranteed && rareChance > 0 && Math.random() < rareChance / 100) level = s.room230RareTargetLevel;
        const item = { id: nextMerge230Id++, xPct: Number((10 + Math.random() * 80).toFixed(2)), yPct: Number((18 + Math.random() * 68).toFixed(2)), level };
        activeMergeItems230.push(item);
        const zone = document.getElementById('alm-merge-zone-230');
        if (zone) makeMergeDomItem(item, zone);
        const count = document.getElementById('alm-merge-active-count-230');
        if (count) count.textContent = `${activeMergeItems230.length} / ${cap}`;
        persistAuraLarpState(false);
        return true;
    }

    function renderRoom230Items() {
        const zone = document.getElementById('alm-merge-zone-230');
        if (!zone) return;
        zone.querySelectorAll('.alm-merge-item').forEach(el => el.remove());
        activeMergeItems230.forEach(item => makeMergeDomItem(item, zone));
        const count = document.getElementById('alm-merge-active-count-230');
        if (count) count.textContent = `${activeMergeItems230.length} / ${getRoom230Capacity()}`;
    }

    function bindRoom230MergeHandlers() {
        const zone = document.getElementById('alm-merge-zone-230');
        if (!zone || zone.dataset.bound === '1') return;
        zone.dataset.bound = '1';
        zone.addEventListener('pointerdown', handleRoom230PointerDown);
    }

    function handleRoom230PointerDown(event) {
        if (!canInteractWithRoom(230)) return;
        const el = event.target && event.target.closest ? event.target.closest('.alm-merge-item') : null;
        if (!el) return;
        event.preventDefault();
        draggingMerge230Id = Number(el.dataset.mergeId);
        el.classList.add('dragging');
        el.style.zIndex = '25';
    }

    function findRoom230MergeTarget(item, x, y, rect) {
        let best = null, bestDistance = Infinity;
        activeMergeItems230.forEach(other => {
            if (other.id === item.id || other.level !== item.level || other.level >= 999) return;
            const cx = rect.left + other.xPct / 100 * rect.width;
            const cy = rect.top + other.yPct / 100 * rect.height;
            const distance = Math.hypot(x - cx, y - cy);
            if (distance <= 42 && distance < bestDistance) { best = other; bestDistance = distance; }
        });
        return best;
    }

    function handleRoom230PointerMove(event) {
        if (draggingMerge230Id === null) return;
        const zone = document.getElementById('alm-merge-zone-230');
        if (!zone) return;
        const rect = zone.getBoundingClientRect();
        const item = activeMergeItems230.find(it => it.id === draggingMerge230Id);
        const el = zone.querySelector(`[data-merge-id="${draggingMerge230Id}"]`);
        if (!item || !el) { draggingMerge230Id = null; return; }
        item.xPct = Number(Math.min(93, Math.max(7, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(2));
        item.yPct = Number(Math.min(90, Math.max(14, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(2));
        el.style.left = `${item.xPct}%`; el.style.top = `${item.yPct}%`;
        zone.querySelectorAll('.merge-target-highlight').forEach(node => node.classList.remove('merge-target-highlight'));
        const target = findRoom230MergeTarget(item, event.clientX, event.clientY, rect);
        if (target) { const targetEl = zone.querySelector(`[data-merge-id="${target.id}"]`); if (targetEl) targetEl.classList.add('merge-target-highlight'); }
    }

    function handleRoom230PointerUp(event) {
        if (draggingMerge230Id === null) return;
        const id = draggingMerge230Id; draggingMerge230Id = null;
        const zone = document.getElementById('alm-merge-zone-230');
        if (!zone) return;
        zone.querySelectorAll('.merge-target-highlight').forEach(node => node.classList.remove('merge-target-highlight'));
        const draggedEl = zone.querySelector(`[data-merge-id="${id}"]`);
        if (draggedEl) { draggedEl.classList.remove('dragging'); draggedEl.style.zIndex = '5'; }
        if (!canInteractWithRoom(230)) return;
        const idx = activeMergeItems230.findIndex(it => it.id === id);
        if (idx < 0) return;
        const item = activeMergeItems230[idx];
        const rect = zone.getBoundingClientRect();
        const target = findRoom230MergeTarget(item, event.clientX, event.clientY, rect);
        if (!target) return;
        const s = initAuraLarpMonsterState();
        target.level = Math.min(999, target.level + 1);
        activeMergeItems230.splice(idx, 1);
        if (draggedEl) draggedEl.remove();
        const targetEl = zone.querySelector(`[data-merge-id="${target.id}"]`);
        if (targetEl) {
            const meta = getMergeMetaByLevel(target.level);
            targetEl.innerHTML = `<span class="alm-merge-emoji">${meta.icon}</span><span class="alm-merge-lvl-badge">Lv.${target.level}</span>`;
            targetEl.classList.remove('merge-pop-in'); void targetEl.offsetWidth; targetEl.classList.add('merge-pop-in');
        }
        const vitaminGain = getVitaminRewardForMerge(target.level);
        s.vitamins = Number((s.vitamins + vitaminGain).toFixed(4));
        s.totalVitamins = Number((s.totalVitamins + vitaminGain).toFixed(4));
        const pop = document.createElement('div'); pop.className = 'alm-merge-pop'; pop.style.left = `${target.xPct}%`; pop.style.top = `${target.yPct}%`; pop.textContent = `+${formatVitaminValue(vitaminGain)} 💊`; zone.appendChild(pop);
        setTimeout(() => { if (pop.parentNode) pop.remove(); }, 700);
        playAddedSound('merge');
        updateRoom230Hud();
        persistAuraLarpState(false);
    }

    function updateRoom230Hud() {
        const s = initAuraLarpMonsterState();
        const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        set('alm-vitamin-balance-230', formatVitaminValue(s.vitamins));
        set('alm-vitamin-total-230', formatVitaminValue(s.totalVitamins));
        set('alm-merge-active-count-230', `${activeMergeItems230.length} / ${getRoom230Capacity()}`);
        set('alm-merge-active-zone-count-230', `${activeMergeItems230.length} / ${getRoom230Capacity()}`);
        set('alm-room230-spawn-rate', `${getRoom230SpawnInterval().toFixed(1)} сек`);
        set('alm-room230-space', String(getRoom230Capacity()));
        set('alm-room230-tomato-chance', `${getMergeLv2ChancePct()}%`);
        set('alm-room230-rare-chance', `${s.room230RareChancePct}% на Lv.${s.room230RareTargetLevel}`);
        const spawnBtn = document.getElementById('alm-room230-spawn-upg');
        const spaceBtn = document.getElementById('alm-room230-space-upg');
        const rareBtn = document.getElementById('alm-room230-rare-upg');
        if (spawnBtn) spawnBtn.disabled = !canInteractWithRoom(230) || s.room230SpawnLvl >= 5 || s.larp < getRoom230SpawnCost();
        if (spaceBtn) spaceBtn.disabled = !canInteractWithRoom(230) || s.room230SpaceLvl >= 20 || s.larp < getRoom230SpaceCost();
        if (rareBtn) rareBtn.disabled = !canInteractWithRoom(230) || s.vitamins < getRoom230RareCost();
        set('alm-room230-spawn-cost', s.room230SpawnLvl >= 5 ? 'МАКС.' : formatWholeNumber(getRoom230SpawnCost()) + ' ларпів');
        set('alm-room230-space-cost', s.room230SpaceLvl >= 20 ? 'МАКС.' : formatWholeNumber(getRoom230SpaceCost()) + ' ларпів');
        set('alm-room230-rare-cost', formatWholeNumber(getRoom230RareCost()) + ' вітамінів');
    }

    function buyRoom230SpawnUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(230) || s.room230SpawnLvl >= 5) return;
        const cost = getRoom230SpawnCost(); if (s.larp < cost) return;
        s.larp -= cost; s.room230SpawnLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyRoom230SpaceUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(230) || s.room230SpaceLvl >= 20) return;
        const cost = getRoom230SpaceCost(); if (s.larp < cost) return;
        s.larp -= cost; s.room230SpaceLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyRoom230RareUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(230)) return;
        const cost = getRoom230RareCost(); if (s.vitamins < cost) return;
        s.vitamins -= cost; s.room230RareUpgradeCount++;
        s.room230RareChancePct = Number((s.room230RareChancePct + 5).toFixed(2));
        if (s.room230RareChancePct >= 100) {
            s.room230GuaranteedLevel = Math.max(s.room230GuaranteedLevel || 1, s.room230RareTargetLevel);
            s.room230RareTargetLevel++;
            s.room230RareChancePct = 5;
        }
        cleanMergeItemsBelow(activeMergeItems230, getRoom230GuaranteedLevel(), 'alm-merge-zone-230');
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }

    function getCatById(id) { return CAT_CONFIG.find(cat => cat.id === id) || null; }
    function getCatChanceText(cat) {
        if (cat.id !== 'cat1') return cat.odds;
        return `решта (${(CAT_REMAINDER_CHANCE * 100).toFixed(2)}%)`;
    }
    function rollCatDrop() {
        const roll = Math.random();
        let cursor = CAT_REMAINDER_CHANCE;
        if (roll < cursor) return CAT_CONFIG[0];
        for (let i = 1; i < CAT_CONFIG.length; i++) {
            cursor += 1 / CAT_CONFIG[i].denominator;
            if (roll < cursor) return CAT_CONFIG[i];
        }
        return CAT_CONFIG[0];
    }
    function openCatPicker(slotIndex) {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(240) || slotIndex < 0 || slotIndex >= s.catSlotCount) return;
        const old = s.catSlots[slotIndex];
        if (old && (old.status !== 'hungry' || old.pendingMice > 0)) return;
        catPickerSlotIndex = slotIndex;
        const modal = document.getElementById('alm-cat-picker-modal');
        const list = document.getElementById('alm-cat-picker-list');
        if (!modal || !list) return;
        list.innerHTML = CAT_CONFIG.map(cat => {
            const normal = s.catInventory[cat.id] || 0, gold = s.goldCatInventory[cat.id] || 0;
            return `<div class="alm-cat-picker-row"><span>${cat.icon} <b>${cat.name}</b><small>Звичайних: ${normal} • Золотих: ${gold}</small></span><span><button class="alm-advanced-secondary" onclick="window.assignAuraLarpCat(${slotIndex},'${cat.id}',false)" ${normal > 0 ? '' : 'disabled'}>Звичайний</button> <button class="alm-advanced-secondary" onclick="window.assignAuraLarpCat(${slotIndex},'${cat.id}',true)" ${gold > 0 ? '' : 'disabled'}>Золотий</button></span></div>`;
        }).join('');
        modal.classList.add('active');
    }
    function closeCatPicker() { const modal = document.getElementById('alm-cat-picker-modal'); if (modal) modal.classList.remove('active'); catPickerSlotIndex = null; }
    function assignCatToSlot(slotIndex, catId, gold) {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(240) || slotIndex < 0 || slotIndex >= s.catSlotCount) return;
        const cat = getCatById(catId); if (!cat) return;
        const old = s.catSlots[slotIndex];
        if (old && (old.status !== 'hungry' || old.pendingMice > 0)) return;
        const inventory = gold ? s.goldCatInventory : s.catInventory;
        if ((inventory[catId] || 0) <= 0) return;
        if (old) {
            if (old.gold) s.goldCatInventory[old.catId] = (s.goldCatInventory[old.catId] || 0) + 1;
            else s.catInventory[old.catId] = (s.catInventory[old.catId] || 0) + 1;
        }
        inventory[catId]--;
        s.catSlots[slotIndex] = { catId, gold: Boolean(gold), status: 'hungry', searchEndMs: null, pendingMice: 0, huntId: 0, claimedHuntId: 0 };
        closeCatPicker(); playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function removeCatFromSlot(slotIndex) {
        const s = initAuraLarpMonsterState();
        const slot = s.catSlots[slotIndex];
        if (!canInteractWithRoom(240) || !slot || slot.status !== 'hungry' || slot.pendingMice > 0) return;
        if (slot.gold) s.goldCatInventory[slot.catId] = (s.goldCatInventory[slot.catId] || 0) + 1;
        else s.catInventory[slot.catId] = (s.catInventory[slot.catId] || 0) + 1;
        s.catSlots[slotIndex] = null;
        persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function feedCat(slotIndex) {
        const s = initAuraLarpMonsterState();
        const index = Number(slotIndex);
        if (!Number.isInteger(index) || index < 0 || index >= s.catSlotCount) return false;
        if (!canInteractWithRoom(240)) return false;

        const slot = s.catSlots[index];
        if (!slot || slot.status !== 'hungry' || Number(slot.pendingMice) > 0) return false;

        const cat = getCatById(slot.catId);
        const fishBalance = Math.max(0, Number(s.fish) || 0);
        if (!cat || fishBalance < cat.fish) return false;

        // Замінюємо об'єкт слота цілком, щоб статус полювання не губився
        // під час нормалізації/збереження стану модуля.
        const startedAt = getCurrentNowMs();
        const huntId = Math.max(Math.floor(startedAt), (Number(slot.huntId) || 0) + 1, (Number(slot.claimedHuntId) || 0) + 1);
        s.fish = Math.max(0, fishBalance - cat.fish);
        s.catSlots[index] = {
            catId: slot.catId,
            gold: Boolean(slot.gold),
            status: 'searching',
            searchEndMs: startedAt + Number(cat.duration) * 1000,
            pendingMice: 0,
            huntId,
            claimedHuntId: Number(slot.claimedHuntId) || 0
        };

        // Спершу надійно зберігаємо стан самого модуля, а потім перемальовуємо
        // кімнату: гравець одразу побачить таймер полювання замість кнопки годування.
        persistAuraLarpState(false);
        playAddedSound('success');
        renderAuraLarpMonsterUI(false);
        updateAddedRoomDynamicHud();
        return true;
    }
    function collectCatMice(slotIndex, buttonEl) {
        const index = Number(slotIndex);
        if (!Number.isInteger(index) || index < 0 || index >= 5) return false;
        const s = initAuraLarpMonsterState();
        const slot = s.catSlots[index];
        if (!canInteractWithRoom(240) || !slot || slot.status !== 'ready') return false;

        const reward = Math.max(0, Math.floor(Number(slot.pendingMice) || 0));
        const huntId = Math.max(0, Math.floor(Number(slot.huntId) || 0));
        if (reward <= 0 || huntId <= 0 || Number(slot.claimedHuntId) === huntId) {
            // Якщо UI або старе збереження ще показує вже отриману нагороду,
            // примусово повертаємо кота в голодний стан без повторної виплати.
            if (Number(slot.claimedHuntId) === huntId && huntId > 0) {
                s.catSlots[index] = { ...slot, status: 'hungry', searchEndMs: null, pendingMice: 0 };
                persistAuraLarpState(false);
                renderAuraLarpMonsterUI(false);
            }
            return false;
        }

        const claimKey = `${index}:${huntId}`;
        if (catCollectionLocks.has(claimKey)) return false;
        catCollectionLocks.add(claimKey);
        if (buttonEl) {
            buttonEl.disabled = true;
            buttonEl.textContent = 'Отримано ✅';
        }

        try {
            // Спочатку фіксуємо одноразове використання нагороди у слоті,
            // лише після цього додаємо мишей до балансу.
            s.catSlots[index] = {
                ...slot,
                status: 'hungry',
                searchEndMs: null,
                pendingMice: 0,
                claimedHuntId: huntId
            };
            s.mice = Math.max(0, Number(s.mice) || 0) + reward;
            s.totalMiceCollected = (Number(s.totalMiceCollected) || 0) + reward;

            playAddedSound('collect');
            persistAuraLarpState(true);
            renderAuraLarpMonsterUI(false);
            updateAddedRoomDynamicHud();
            return true;
        } finally {
            catCollectionLocks.delete(claimKey);
        }
    }
    function buyCatEgg() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(240) || s.catEggActive || s.fish < CAT_EGG_COST) return;
        s.fish -= CAT_EGG_COST; s.catEggActive = true; s.catEggHits = 0;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function hitCatEgg() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(240) || !s.catEggActive) return;
        s.catEggHits = Math.min(4, (s.catEggHits || 0) + 1);
        if (s.catEggHits >= 4) {
            const cat = rollCatDrop(); s.catInventory[cat.id] = (s.catInventory[cat.id] || 0) + 1;
            s.catEggActive = false; s.catEggHits = 0;
            s.lastCatDrop = cat.id; playAddedSound('hatch');
            persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
            return;
        }
        playAddedSound('click'); persistAuraLarpState(false); renderAuraLarpMonsterUI(false);
    }
    function combineGoldenCat(catId) {
        const s = initAuraLarpMonsterState();
        if (!canInteractWithRoom(240) || !getCatById(catId) || (s.catInventory[catId] || 0) < 5) return;
        s.catInventory[catId] -= 5; s.goldCatInventory[catId] = (s.goldCatInventory[catId] || 0) + 1;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyCatLarpUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(240)) return;
        const cost = Math.round(CAT_LARP_BASE_COST * Math.pow(CAT_LARP_COST_SCALE, s.catLarpLvl || 0));
        if (s.mice < cost) return;
        s.mice -= cost; s.catLarpLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyCatSlotUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(240) || s.catSlotCount >= 5) return;
        const cost = CAT_SLOT_COSTS[s.catSlotCount - 2]; if (s.larp < cost) return;
        s.larp -= cost; s.catSlotCount++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }

    function getKyivDateParts(ms) {
        const parts = new Intl.DateTimeFormat('en-CA', { timeZone:'Europe/Kyiv', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date(ms));
        const out = {}; parts.forEach(part => { if (part.type !== 'literal') out[part.type] = part.value; });
        return { year:Number(out.year), month:Number(out.month), day:Number(out.day), key:`${out.year}-${out.month}-${out.day}` };
    }
    function kyivLocalMidnightToUtc(y, m, d) {
        const desired = Date.UTC(y, m - 1, d, 0, 0, 0);
        let guess = desired;
        const fmt = new Intl.DateTimeFormat('en-GB', { timeZone:'Europe/Kyiv', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23' });
        for (let i = 0; i < 4; i++) {
            const parts = {}; fmt.formatToParts(new Date(guess)).forEach(p => { if (p.type !== 'literal') parts[p.type] = Number(p.value); });
            const represented = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
            guess += desired - represented;
        }
        return guess;
    }
    function getNextKyivResetMs(now = getCurrentNowMs()) {
        const p = getKyivDateParts(now); const tomorrow = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
        return kyivLocalMidnightToUtc(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate());
    }
    function getQuestSnapshot(s) {
        return {
            snow:Number(s.totalSnow || 0), trash:Number(s.totalTrash || 0), roosters:Number(s.roostersKilled || 0),
            goldRoosters:Number(s.goldenRoostersKilled || 0), vitamins:Number(s.totalVitamins || 0), stone:Number(s.totalStone || 0),
            orangutans:Number(s.orangutanKills || 0), titles:Number(s.titleOpenedTotal || 0), eternal:Number((s.titleCounts || {}).eternal || 0),
            astral:Number((s.titleCounts || {}).astral_messenger || 0), magic:Number(s.totalMagic || 0), fish:Number(s.totalFish || 0),
            ruby:Number((s.fishIndex || {}).rubyPiranha || 0), salmon:Number((s.fishIndex || {}).royalSalmon || 0)
        };
    }
    function getQuestMetricValue(metric, s) { return getQuestSnapshot(s)[metric] || 0; }
    function pickDailyQuests(count, already = []) {
        const used = new Set(already.map(q => q.id));
        const candidates = DAILY_QUEST_POOL.filter(q => !used.has(q.id));
        const chosen = [];
        while (chosen.length < count && candidates.length) {
            const idx = Math.floor(Math.random() * candidates.length);
            const [entry] = candidates.splice(idx, 1); chosen.push({ ...entry, progress:0, completed:false, claimed:false });
        }
        return chosen;
    }
    function ensureDailyQuests(s, now) {
        const date = getKyivDateParts(now);
        if (s.dailyQuestDayKey !== date.key || !Array.isArray(s.dailyQuests) || !s.dailyQuests.length || !s.dailyQuestSnapshot) {
            s.dailyQuestDayKey = date.key;
            s.dailyQuestSnapshot = getQuestSnapshot(s);
            s.dailyQuests = pickDailyQuests(s.questExtraSlotUnlocked ? 4 : 3);
            return true;
        }
        if (s.questExtraSlotUnlocked && s.dailyQuests.length < 4) {
            s.dailyQuests = s.dailyQuests.concat(pickDailyQuests(4 - s.dailyQuests.length, s.dailyQuests));
            return true;
        }
        return false;
    }
    function updateDailyQuestProgress(s) {
        const baseline = s.dailyQuestSnapshot || getQuestSnapshot(s);
        let completedAny = false;
        (s.dailyQuests || []).forEach(q => {
            if (!q) return;
            // Старі завершені квести вже автоматично видавали токени у попередній версії.
            // Позначаємо їх забраними, щоб не видати нагороду вдруге після оновлення.
            if (q.claimed === undefined) q.claimed = Boolean(q.completed);
            if (q.completed) return;
            const current = getQuestMetricValue(q.metric, s);
            q.progress = Math.min(q.target, Math.max(0, current - Number(baseline[q.metric] || 0)));
            if (q.progress >= q.target) {
                q.completed = true;
                q.claimed = false;
                completedAny = true;
                playAddedSound('quest');
            }
        });
        return completedAny;
    }
    function claimDailyQuestReward(index) {
        // Забрати нагороду можна лише фізично перебуваючи у відкритій кімнаті 250.
        if (!isAdvancedRoomLive(250)) return false;
        const s = initAuraLarpMonsterState();
        const questIndex = Math.floor(Number(index));
        if (!Number.isInteger(questIndex) || questIndex < 0 || questIndex >= s.dailyQuests.length) return false;
        const quest = s.dailyQuests[questIndex];
        if (!quest || !quest.completed) return false;
        if (quest.claimed === undefined && quest.completed) {
            // Додаткова міграція для старих збережень, де квест завершено до ручного збору.
            quest.claimed = true;
            persistAuraLarpState(false);
            return false;
        }
        if (quest.claimed) return false;
        const reward = Math.max(0, Math.floor(Number(quest.reward) || 0));
        if (reward <= 0) return false;
        // Спершу фіксуємо claimed, щоб повторне/подвійне натискання не видало нагороду двічі.
        quest.claimed = true;
        s.questTokens = Math.max(0, Number(s.questTokens) || 0) + reward;
        s.totalQuestTokensCollected = (Number(s.totalQuestTokensCollected) || 0) + reward;
        playAddedSound('quest');
        persistAuraLarpState(true);
        renderAuraLarpMonsterUI(false);
        return true;
    }
    function buyExtraDailyQuest() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(250) || s.questExtraSlotUnlocked || s.larp < QUEST_EXTRA_COST) return;
        s.larp -= QUEST_EXTRA_COST; s.questExtraSlotUnlocked = true; ensureDailyQuests(s, getCurrentNowMs());
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyQuestLarpUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(250)) return;
        const cost = QUEST_LARP_BASE_COST + (s.questLarpLvl || 0);
        if (s.questTokens < cost) return;
        s.questTokens -= cost; s.questLarpLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyLargeMagicChanceUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(260) || s.largeMagicChanceLvl >= 50) return;
        const cost = getLargeMagicChanceCost(); if (s.larp < cost) return;
        s.larp -= cost; s.largeMagicChanceLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }
    function buyLargeFishChanceUpgrade() {
        const s = initAuraLarpMonsterState(); if (!canInteractWithRoom(260) || s.largeFishChanceLvl >= 50) return;
        const cost = getLargeFishChanceCost(); if (s.larp < cost) return;
        s.larp -= cost; s.largeFishChanceLvl++;
        playAddedSound('success'); persistAuraLarpState(true); renderAuraLarpMonsterUI(false);
    }

    function renderCatInventoryHtml(s) {
        return CAT_CONFIG.map(cat => {
            const normal = s.catInventory[cat.id] || 0, gold = s.goldCatInventory[cat.id] || 0;
            return `<div class="alm-cat-inventory-row"><span>${cat.icon} <b>${cat.name}</b><small>🐟 ${formatWholeNumber(cat.fish)} / ${formatAdvancedDuration(cat.duration)} • 🐭 ${cat.min}–${cat.max} за пошук • шанс ${getCatChanceText(cat)}</small></span><span>×${normal} звич. / ×${gold} зол.</span><button class="alm-advanced-secondary" onclick="window.combineAuraLarpGoldenCat('${cat.id}')" ${normal >= 5 ? '' : 'disabled'}>Об'єднати 5 → ✨</button></div>`;
        }).join('');
    }
    function renderCatSlotsHtml(s, canAct) {
        return Array.from({ length:s.catSlotCount }, (_, index) => {
            const slot = s.catSlots[index];
            if (!slot) return `<div class="alm-cat-slot"><b>Місце ${index + 1}</b><div class="alm-cat-empty">🐾 Порожнє місце</div><button class="alm-advanced-primary" onclick="window.openAuraLarpCatPicker(${index})" ${canAct ? '' : 'disabled'}>➕ Обрати кота</button></div>`;
            const cat = getCatById(slot.catId); const title = `${slot.gold ? '✨ Золотий ' : ''}${cat.name}`;
            let status = slot.status === 'searching' ? `Шукає мишей: <b id="alm-cat-timer-${index}">${formatAdvancedDuration(Math.max(0,(slot.searchEndMs-getCurrentNowMs())/1000))}</b>` : slot.status === 'ready' ? `Знайшов <b>${formatWholeNumber(slot.pendingMice)}</b> мишей!` : 'Голодний — готовий до пошуку';
            const action = slot.status === 'searching'
                ? `<button class="alm-advanced-secondary" disabled>⏳ Шукає…</button>`
                : slot.status === 'ready'
                    ? `<button class="alm-advanced-primary" onclick="window.collectAuraLarpCatMice(${index}, this)">Забрати ${formatWholeNumber(slot.pendingMice)} 🐭</button>`
                    : `<button class="alm-advanced-primary" onclick="window.feedAuraLarpCat(${index})" ${canAct && s.fish >= cat.fish ? '' : 'disabled'}>Нагодувати: ${formatWholeNumber(cat.fish)} 🐟</button>`;
            const replace = slot.status === 'hungry' && !slot.pendingMice ? `<button class="alm-advanced-secondary" onclick="window.removeAuraLarpCat(${index})">Зняти кота</button><button class="alm-advanced-secondary" onclick="window.openAuraLarpCatPicker(${index})">Замінити</button>` : '';
            return `<div class="alm-cat-slot ${slot.gold ? 'gold' : ''}"><b>Місце ${index + 1}</b><div class="alm-cat-slot-title">${cat.icon} ${title}</div><div class="alm-advanced-muted">${status}</div><div class="alm-cat-slot-actions">${action}${replace}</div></div>`;
        }).join('');
    }

    function renderAddedRoomHtml(step, selectorHtml, accessBannerHtml) {
        const s = initAuraLarpMonsterState(); const canAct = canInteractWithRoom(step);
        if (step === 230) {
            const items = activeMergeItems230.map(item => {
                const meta = getMergeMetaByLevel(item.level);
                return `<div class="alm-merge-item" data-merge-id="${item.id}" style="left:${item.xPct}%;top:${item.yPct}%"><span class="alm-merge-emoji">${meta.icon}</span><span class="alm-merge-lvl-badge">Lv.${item.level}</span></div>`;
            }).join('');
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">🍉 Кімната 230 — Фруктова лабораторія</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">💊 Вітаміни <b id="alm-vitamin-balance-230">${formatVitaminValue(s.vitamins)}</b></div><div class="alm-advanced-stat">📚 Всього вітамінів <b id="alm-vitamin-total-230">${formatVitaminValue(s.totalVitamins)}</b></div><div class="alm-advanced-stat">🍇 Фруктів <b id="alm-merge-active-count-230">${activeMergeItems230.length} / ${getRoom230Capacity()}</b></div><div class="alm-advanced-stat">⏱️ Респавн <b id="alm-room230-spawn-rate">${getRoom230SpawnInterval().toFixed(1)} сек</b></div><div class="alm-advanced-stat">📦 Місця <b id="alm-room230-space">${getRoom230Capacity()}</b></div><div class="alm-advanced-stat">🍅 Шанс помідора (прокачка кімнати 70) <b id="alm-room230-tomato-chance">${getMergeLv2ChancePct()}%</b></div></div>
                <div class="alm-advanced-card ${canAct ? '' : 'dimmed'}"><div class="alm-zone-topbar"><span>Перетягуй два однакові фрукти один на одного</span><span id="alm-merge-active-zone-count-230">${activeMergeItems230.length} / ${getRoom230Capacity()}</span></div><div id="alm-merge-zone-230" class="alm-merge-zone">${items}<div class="alm-snow-hint">З'єднуй однакові фрукти: 2 → 1</div><div class="alm-zone-bottom-pill">За злиття нараховуються вітаміни</div></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">⚙️ Прокачки кімнати 230</div>
                    <div class="alm-advanced-upgrade"><div><b>⚡ Швидкість респавну</b><div class="alm-advanced-muted">Рівень ${s.room230SpawnLvl}/5 • зараз ${getRoom230SpawnInterval().toFixed(1)} сек • −0.1 сек за рівень</div><div class="alm-advanced-muted">Ціна: <span id="alm-room230-spawn-cost">${s.room230SpawnLvl>=5?'МАКС.':formatWholeNumber(getRoom230SpawnCost())+' ларпів'}</span> (перша прокачка — 100 Qa, далі x1.6)</div></div><button id="alm-room230-spawn-upg" class="alm-advanced-primary" onclick="window.buyAuraLarp230Spawn()" ${canAct && s.room230SpawnLvl<5 && s.larp>=getRoom230SpawnCost()?'':'disabled'}>+</button></div>
                    <div class="alm-advanced-upgrade"><div><b>📦 Місця на полі</b><div class="alm-advanced-muted">Рівень ${s.room230SpaceLvl}/20 • зараз ${getRoom230Capacity()} • +1 місце за рівень</div><div class="alm-advanced-muted">Ціна: <span id="alm-room230-space-cost">${s.room230SpaceLvl>=20?'МАКС.':formatWholeNumber(getRoom230SpaceCost())+' ларпів'}</span></div></div><button id="alm-room230-space-upg" class="alm-advanced-primary" onclick="window.buyAuraLarp230Space()" ${canAct && s.room230SpaceLvl<20 && s.larp>=getRoom230SpaceCost()?'':'disabled'}>+</button></div>
                    <div class="alm-advanced-upgrade"><div><b>🥕 Шанс фруктів рівня ${s.room230RareTargetLevel}</b><div class="alm-advanced-muted">Поточний шанс: <span id="alm-room230-rare-chance">${s.room230RareChancePct}% на Lv.${s.room230RareTargetLevel}</span> • +5% за рівень. Коли шанс сягає 100%, наступний рівень одразу починається з 5%.</div><div class="alm-advanced-muted">Ціна: <span id="alm-room230-rare-cost">${formatWholeNumber(getRoom230RareCost())} вітамінів</span></div></div><button id="alm-room230-rare-upg" class="alm-advanced-primary" onclick="window.buyAuraLarp230Rare()" ${canAct && s.vitamins>=getRoom230RareCost()?'':'disabled'}>+</button></div>
                    <div class="alm-advanced-muted">Прокачка шансу помідорів у кімнаті 70 також діє тут: кожен її рівень додає +10% шансу помідора замість огірка. При 100% помідори гарантовані, а огірки, які вже не можуть з'явитися, прибираються з поля. Власна прокачка швидкості й місткості кімнати 230 також гарантує помідори після повного прокачування.</div>
                </div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ по зібраних вітамінах</div><div id="alm-vitamin-lb-list-230" class="alm-snow-lb-list"><div style="color:#94a3b8;font-size:0.8rem;text-align:center;padding:8px;">Завантаження...</div></div></div>`;
        }
        if (step === 240) {
            const slots = renderCatSlotsHtml(s, canAct);
            const slotUpgradeCost = s.catSlotCount >= 5 ? null : CAT_SLOT_COSTS[s.catSlotCount - 2];
            const eggHtml = s.catEggActive
                ? `<div class="alm-cat-egg">🥚<b>Яйце кота</b><span>Стуків: ${s.catEggHits}/4</span><button class="alm-advanced-primary" onclick="window.hitAuraLarpCatEgg()" ${canAct?'':'disabled'}>👊 Стукнути (${s.catEggHits}/4)</button></div>`
                : `<div class="alm-cat-egg">🥚<b>Котяче яйце</b><span>Ціна: ${CAT_EGG_COST} риби • потрібно 4 рази стукнути</span><button class="alm-advanced-primary" onclick="window.buyAuraLarpCatEgg()" ${canAct && s.fish>=CAT_EGG_COST?'':'disabled'}>Купити яйце — 500 🐟</button></div>`;
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">🐈 Кімната 240 — Котяче поселення</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">🐟 Риба <b>${formatWholeNumber(s.fish)}</b></div><div class="alm-advanced-stat">🐭 Миші <b id="alm-cat-mice">${formatWholeNumber(s.mice)}</b></div><div class="alm-advanced-stat">👑 Множник ларпів <b>x${(1+s.catLarpLvl*0.05).toFixed(2)}</b></div><div class="alm-advanced-stat">🏠 Місця <b>${s.catSlotCount}/5</b></div></div>
                <div class="alm-advanced-card">${eggHtml}<div class="alm-advanced-muted">Шанс першого кота — решта після шансів інших 11 котів (${(CAT_REMAINDER_CHANCE*100).toFixed(2)}%). Яйце коштує 500 риби; для вилуплення потрібно 4 удари.</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏡 Місця для котів</div><div class="alm-cat-slot-grid">${slots}</div><div class="alm-advanced-upgrade"><div><b>Відкрити місце ${s.catSlotCount+1}</b><div class="alm-advanced-muted">${s.catSlotCount>=5?'Усі 5 місць відкрито':`Ціна: ${formatWholeNumber(slotUpgradeCost)} ларпів`}</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpCatSlot()" ${canAct && s.catSlotCount<5 && s.larp>=slotUpgradeCost?'':'disabled'}>Відкрити</button></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🐾 Усі коти у твоїй колекції</div><div class="alm-cat-inventory">${renderCatInventoryHtml(s)}</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за зібраними мишами</div><div id="alm-cat-mice-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🐭 Прокачка мишачого прибутку</div><div class="alm-advanced-upgrade"><div><b>x${(1+s.catLarpLvl*0.05).toFixed(2)} ларпів</b><div class="alm-advanced-muted">Наступний рівень: x${(1+(s.catLarpLvl+1)*0.05).toFixed(2)} • ціна ${Math.round(CAT_LARP_BASE_COST*Math.pow(CAT_LARP_COST_SCALE,s.catLarpLvl))} мишей (x1.1 кожного разу)</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpCatLarp()" ${canAct && s.mice>=Math.round(CAT_LARP_BASE_COST*Math.pow(CAT_LARP_COST_SCALE,s.catLarpLvl))?'':'disabled'}>+</button></div><div class="alm-advanced-muted">Золотий кіт дає на 25% більше мишей за кожен пошук. Об'єднай 5 однакових котів у колекції, щоб отримати золотого.</div></div>
                <div id="alm-cat-picker-modal" class="alm-cat-modal"><div class="alm-cat-modal-card"><div class="alm-side-panel-title">Оберіть кота для місця</div><div id="alm-cat-picker-list"></div><button class="alm-advanced-secondary" onclick="window.closeAuraLarpCatPicker()">Закрити</button></div></div>`;
        }
        if (step === 250) {
            const next = getNextKyivResetMs(getCurrentNowMs());
            const quests = (s.dailyQuests || []).map((q, idx) => {
                const progress = Math.min(q.target, Number(q.progress) || 0);
                const pct = q.target > 0 ? Math.min(100, progress / q.target * 100) : 0;
                const claimed = q.claimed === undefined ? Boolean(q.completed) : Boolean(q.claimed);
                const claimHtml = q.completed && !claimed
                    ? `<button class="alm-advanced-primary alm-quest-claim-btn" onclick="window.claimAuraLarpQuestReward(${idx})" ${canAct ? '' : 'disabled'}>🎁 Забрати +${q.reward} токенів</button>`
                    : (q.completed && claimed ? `<div class="alm-quest-progress">✅ Нагороду отримано</div>` : '');
                const statusText = q.completed ? (claimed ? '✅ Виконано' : '✅ Виконано — заберіть нагороду') : '';
                return `<div class="alm-quest-card ${q.completed?'completed':''}"><div class="alm-quest-head"><b>${idx+1}. ${q.title}</b><span>+${q.reward} 🪙</span></div><div class="alm-advanced-progress"><div id="alm-quest-bar-${idx}" style="width:${pct}%"></div></div><div class="alm-quest-progress" id="alm-quest-progress-${idx}">${formatWholeNumber(progress)} / ${formatWholeNumber(q.target)} ${statusText}</div>${claimHtml}</div>`;
            }).join('');
            const questCost = QUEST_LARP_BASE_COST + s.questLarpLvl;
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">📜 Кімната 250 — Щоденні квести</div>
                <div class="alm-advanced-stats-grid"><div class="alm-advanced-stat">🪙 Квестові токени <b id="alm-quest-tokens">${formatWholeNumber(s.questTokens)}</b></div><div class="alm-advanced-stat">⏳ До оновлення <b id="alm-quest-reset-timer">${formatAdvancedDuration((next-getCurrentNowMs())/1000)}</b></div><div class="alm-advanced-stat">📅 День за Києвом <b>${s.dailyQuestDayKey}</b></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🎯 Активні завдання (${s.dailyQuests.length}/ ${s.questExtraSlotUnlocked?4:3})</div><div class="alm-quest-list">${quests}</div><div class="alm-advanced-muted">Завдання оновлюються щодня о 00:00 за київським часом і доступні 24 години. Після виконання заберіть токени кнопкою на картці квесту. Забрати нагороду можна лише перебуваючи у кімнаті 250; незабрані нагороди зникають під час щоденного оновлення.</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🏆 Топ за зібраними квестовими токенами</div><div id="alm-quest-tokens-lb-list" class="alm-snow-lb-list">Завантаження...</div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">⚙️ Покращення</div><div class="alm-advanced-upgrade"><div><b>Четвертий щоденний квест</b><div class="alm-advanced-muted">${s.questExtraSlotUnlocked?'Відкрито назавжди':'Ціна: 2.5 Qi ларпів'}</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpExtraQuest()" ${canAct && !s.questExtraSlotUnlocked && s.larp>=QUEST_EXTRA_COST?'':'disabled'}>${s.questExtraSlotUnlocked?'Відкрито':'Відкрити'}</button></div>
                    <div class="alm-advanced-upgrade"><div><b>x${(1+s.questLarpLvl*0.05).toFixed(2)} ларпів</b><div class="alm-advanced-muted">Наступне x${(1+(s.questLarpLvl+1)*0.05).toFixed(2)} • ціна ${questCost} токенів (кожен рівень +1 токен)</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpQuestLarp()" ${canAct && s.questTokens>=questCost?'':'disabled'}>+</button></div></div>`;
        }
        if (step === 260) {
            return `${selectorHtml}${accessBannerHtml}<div class="alm-section-heading">✨ Кімната 260 — Велика удача</div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🔮 Велика частинка магії — кімната 190</div><div class="alm-advanced-upgrade"><div><b>Шанс x5 магії: ${getLargeMagicChancePct()}%</b><div class="alm-advanced-muted">Рівень ${s.largeMagicChanceLvl}/50 • +1% за рівень</div><div class="alm-advanced-muted">Ціна: ${s.largeMagicChanceLvl>=50?'МАКС.':formatWholeNumber(getLargeMagicChanceCost())+' ларпів'}</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpLargeMagic()" ${canAct && s.largeMagicChanceLvl<50 && s.larp>=getLargeMagicChanceCost()?'':'disabled'}>+</button></div></div>
                <div class="alm-advanced-card"><div class="alm-side-panel-title">🐟 Велика риба — кімната 220</div><div class="alm-advanced-upgrade"><div><b>Шанс x5 риби: ${getLargeFishChancePct()}%</b><div class="alm-advanced-muted">Рівень ${s.largeFishChanceLvl}/50 • +1% за рівень</div><div class="alm-advanced-muted">Ціна: ${s.largeFishChanceLvl>=50?'МАКС.':formatWholeNumber(getLargeFishChanceCost())+' ларпів'}</div></div><button class="alm-advanced-primary" onclick="window.buyAuraLarpLargeFish()" ${canAct && s.largeFishChanceLvl<50 && s.larp>=getLargeFishChanceCost()?'':'disabled'}>+</button></div></div>
                <div class="alm-advanced-muted">Обидва шанси мають максимум 50%. Велика знахідка множить відповідну нагороду на x5.</div>`;
        }
        return null;
    }

    function updateAddedRoomDynamicHud() {
        const s = initAuraLarpMonsterState(); const now = getCurrentNowMs();
        const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        if (activeRoomStep === 230) updateRoom230Hud();
        if (activeRoomStep === 240) {
            set('alm-cat-mice', formatWholeNumber(s.mice));
            s.catSlots.slice(0, s.catSlotCount).forEach((slot, index) => {
                if (!slot || slot.status !== 'searching' || !slot.searchEndMs) return;
                set(`alm-cat-timer-${index}`, formatAdvancedDuration(Math.max(0, (slot.searchEndMs-now)/1000)));
            });
        }
        if (activeRoomStep === 250) {
            set('alm-quest-tokens', formatWholeNumber(s.questTokens));
            set('alm-quest-reset-timer', formatAdvancedDuration((getNextKyivResetMs(now)-now)/1000));
            (s.dailyQuests || []).forEach((q, idx) => {
                const progress = Math.min(q.target, Number(q.progress) || 0); const bar = document.getElementById(`alm-quest-bar-${idx}`);
                if (bar) bar.style.width = `${Math.min(100, progress/q.target*100)}%`;
                const claimed = q.claimed === undefined ? Boolean(q.completed) : Boolean(q.claimed);
                const status = q.completed ? (claimed ? '✅ Виконано' : '✅ Виконано — заберіть нагороду') : '';
                set(`alm-quest-progress-${idx}`, `${formatWholeNumber(progress)} / ${formatWholeNumber(q.target)} ${status}`);
            });
        }
    }

    function updateAddedContentLogic(dtSeconds, now) {
        const s = initAuraLarpMonsterState(); let needsRender = false; let changed = false;
        if (s.maxUnlockedStep >= 230) {
            const guaranteed = getRoom230EffectiveGuaranteedLevel();
            if (cleanMergeItemsBelow(activeMergeItems230, guaranteed, 'alm-merge-zone-230')) changed = true;
            if (cleanMergeItemsBelow(activeMergeItems, (getMergeLv2ChancePct() >= 100 ? 2 : 1), 'alm-merge-zone')) changed = true;
            if (activeMergeItems230.length < getRoom230Capacity()) {
                merge230SpawnAccumSec += dtSeconds;
                const interval = getRoom230SpawnInterval();
                let spawned = 0;
                while (merge230SpawnAccumSec >= interval && activeMergeItems230.length < getRoom230Capacity() && spawned < 10) {
                    merge230SpawnAccumSec -= interval; spawnRoom230Fruit(); spawned++;
                }
            } else merge230SpawnAccumSec = 0;
        }
        if (s.catSlots && s.catSlots.some(slot => slot && slot.status === 'searching' && slot.searchEndMs && now >= slot.searchEndMs)) {
            s.catSlots.forEach(slot => {
                if (!slot || slot.status !== 'searching' || !slot.searchEndMs || now < slot.searchEndMs) return;
                const cat = getCatById(slot.catId); if (!cat) return;
                const raw = cat.min + Math.floor(Math.random() * (cat.max-cat.min+1));
                slot.pendingMice = Math.round(raw * (slot.gold ? 1.25 : 1));
                slot.status = 'ready'; slot.searchEndMs = null; changed = true;
                playAddedSound('success');
            });
            needsRender = isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 240;
        }
        const dayChanged = ensureDailyQuests(s, now);
        const questsAwarded = updateDailyQuestProgress(s);
        if (dayChanged || questsAwarded) {
            changed = true;
            needsRender = needsRender || (isAuraLarpModeActive && activeLarpSubTab === 'room' && activeRoomStep === 250);
        }
        if (changed) persistAuraLarpState(false);
        if (isAuraLarpModeActive && activeLarpSubTab === 'room') updateAddedRoomDynamicHud();
        if (needsRender) renderAuraLarpMonsterUI(false);
        return needsRender;
    }

    function injectAddedRoomStyles() {
        if (document.getElementById('alm-added-room-styles')) return;
        const style = document.createElement('style'); style.id = 'alm-added-room-styles';
        style.textContent = `
            .alm-cat-slot-grid,.alm-quest-list,.alm-cat-inventory{display:grid;grid-template-columns:1fr;gap:10px}
            .alm-cat-slot,.alm-quest-card{background:rgba(15,23,42,.75);border:1px solid rgba(148,163,184,.28);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}
            .alm-cat-slot.gold{border-color:#facc15;box-shadow:0 0 12px rgba(250,204,21,.18)}
            .alm-cat-slot-title{font-size:1.05rem;font-weight:900;color:#f8fafc}
            .alm-cat-empty{font-size:1.4rem;color:#94a3b8;padding:8px 0}
            .alm-cat-slot-actions{display:flex;flex-wrap:wrap;gap:6px}
            .alm-cat-slot-actions button{flex:1 1 auto}
            .alm-cat-egg{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:1.1rem}
            .alm-cat-egg span{font-size:.8rem;color:#cbd5e1}
            .alm-cat-inventory-row,.alm-cat-picker-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px;border-bottom:1px solid rgba(148,163,184,.16)}
            .alm-cat-inventory-row small,.alm-cat-picker-row small{display:block;font-size:.72rem;color:#94a3b8;margin-top:3px}
            .alm-cat-inventory-row span:last-of-type{white-space:nowrap;color:#fde68a;font-weight:800;font-size:.8rem}
            .alm-cat-picker-row button{margin:3px 0}
            .alm-cat-modal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:10050;align-items:center;justify-content:center;padding:18px}
            .alm-cat-modal.active{display:flex}
            .alm-cat-modal-card{width:min(620px,100%);max-height:85vh;overflow:auto;background:#1e1730;border:2px solid #f1c40f;border-radius:16px;padding:16px}
            .alm-quest-head{display:flex;justify-content:space-between;gap:8px;align-items:center}
            .alm-quest-head span{color:#facc15;font-weight:900;white-space:nowrap}
            .alm-quest-card.completed{border-color:#4ade80}
            .alm-quest-progress{font-size:.78rem;color:#cbd5e1}
            #alm-merge-zone-230{min-height:290px}
            @media(max-width:520px){.alm-cat-inventory-row,.alm-cat-picker-row{align-items:flex-start}.alm-cat-inventory-row button{width:100%}}
        `;
        document.head.appendChild(style);
    }

    // Інтеграція нових систем із наявними функціями збереження, рендеру й ігрового циклу.
    const baseInitAdded = initAuraLarpMonsterState;
    initAuraLarpMonsterState = function() {
        const s = baseInitAdded();
        ensureAddedContentState(s);
        restoreRoom230MergeItems(s);
        return s;
    };
    const basePersistAdded = persistAuraLarpState;
    persistAuraLarpState = function(callMainSave) {
        const s = initAuraLarpMonsterState();
        s.savedMergeItems230 = activeMergeItems230.map(it => ({ xPct:it.xPct, yPct:it.yPct, level:it.level }));
        basePersistAdded(callMainSave);
    };
    const baseRenderAdvancedAdded = renderAdvancedRoomHtml;
    renderAdvancedRoomHtml = function(step, selectorHtml, accessBannerHtml) {
        if ([230,240,250,260].includes(step)) return renderAddedRoomHtml(step, selectorHtml, accessBannerHtml);
        return baseRenderAdvancedAdded(step, selectorHtml, accessBannerHtml);
    };
    const baseRenderAdded = renderAuraLarpMonsterUI;
    renderAuraLarpMonsterUI = function(shouldScrollToChar) {
        injectAddedRoomStyles();
        baseRenderAdded(shouldScrollToChar);
        if (activeLarpSubTab === 'room') {
            if (activeRoomStep === 230) { bindRoom230MergeHandlers(); renderRoom230Items(); updateRoom230Hud(); }
            else if ([240,250,260].includes(activeRoomStep)) updateAddedRoomDynamicHud();
        }
    };
    const baseTickAdded = tickAuraLarpLogic;
    tickAuraLarpLogic = function(dtSeconds) {
        baseTickAdded(dtSeconds);
        updateAddedContentLogic(dtSeconds, getCurrentNowMs());
    };
    const baseUpdateHudAdded = updateAdvancedRoomDynamicHud;
    updateAdvancedRoomDynamicHud = function() { baseUpdateHudAdded(); updateAddedRoomDynamicHud(); };
    const baseMergePointerMoveAdded = handleMergePointerMove;
    handleMergePointerMove = function(event) { baseMergePointerMoveAdded(event); handleRoom230PointerMove(event); };
    const baseMergePointerUpAdded = handleMergePointerUp;
    handleMergePointerUp = function(event) { const before = activeMergeItems.map(it => `${it.id}:${it.level}`).join('|'); baseMergePointerUpAdded(event); const after = activeMergeItems.map(it => `${it.id}:${it.level}`).join('|'); if (before !== after) playAddedSound('merge'); };
    const baseSnowCollectAdded = collectSnowflakeById;
    collectSnowflakeById = function(id) { const before = activeSnowflakes.length; baseSnowCollectAdded(id); if (activeSnowflakes.length < before) playAddedSound('collect'); };
    const baseMagicCollectAdded = collectMagicParticle;
    collectMagicParticle = function(id) { const before = activeMagicParticles.length; baseMagicCollectAdded(id); if (activeMagicParticles.length < before) playAddedSound('collect'); };
    const baseTrashUpAdded = handleTrashPointerUp;
    handleTrashPointerUp = function(event) { const before = activeTrashItems.length; baseTrashUpAdded(event); if (activeTrashItems.length < before) playAddedSound('collect'); };

    document.addEventListener('click', event => {
        if (event.target && event.target.closest && event.target.closest('#tab-aura-larp-monster button')) playAddedSound('click');
    }, true);
    window.addEventListener('pointermove', handleRoom230PointerMove);
    window.addEventListener('pointerup', handleRoom230PointerUp);
    window.addEventListener('pointercancel', () => { draggingMerge230Id = null; });

    window.buyAuraLarp230Spawn = buyRoom230SpawnUpgrade;
    window.buyAuraLarp230Space = buyRoom230SpaceUpgrade;
    window.buyAuraLarp230Rare = buyRoom230RareUpgrade;
    window.buyAuraLarpCatEgg = buyCatEgg;
    window.hitAuraLarpCatEgg = hitCatEgg;
    window.openAuraLarpCatPicker = openCatPicker;
    window.closeAuraLarpCatPicker = closeCatPicker;
    window.assignAuraLarpCat = assignCatToSlot;
    window.removeAuraLarpCat = removeCatFromSlot;
    window.feedAuraLarpCat = feedCat;
    window.collectAuraLarpCatMice = collectCatMice;
    window.combineAuraLarpGoldenCat = combineGoldenCat;
    window.buyAuraLarpCatLarp = buyCatLarpUpgrade;
    window.buyAuraLarpCatSlot = buyCatSlotUpgrade;
    window.buyAuraLarpExtraQuest = buyExtraDailyQuest;
    window.claimAuraLarpQuestReward = claimDailyQuestReward;
    window.buyAuraLarpQuestLarp = buyQuestLarpUpgrade;
    window.buyAuraLarpLargeMagic = buyLargeMagicChanceUpgrade;
    window.buyAuraLarpLargeFish = buyLargeFishChanceUpgrade;

    // ------------------------------------------
    // ГЛОБАЛЬНІ СЛУХАЧІ ТА ЕКСПОРТ ФУНКЦІЙ
    // ------------------------------------------
    window.addEventListener('pointermove', function (e) {
        if (draggingTrashId !== null) handleTrashPointerMove(e);
        if (draggingMergeId !== null) handleMergePointerMove(e);
    });

    window.addEventListener('beforeunload', function () {
        const s = initAuraLarpMonsterState();
        s.titleAutoOpen = false;
        persistAuraLarpState(false);
    });

    window.addEventListener('pointerup', function (e) {
        isPointerSwipingSnow = false;
        if (draggingTrashId !== null) handleTrashPointerUp(e);
        if (draggingMergeId !== null) handleMergePointerUp(e);
    });

    window.addEventListener('pointercancel', function () {
        isPointerSwipingSnow = false;
        draggingTrashId = null;
        draggingMergeId = null;
    });

    setInterval(function () {
        const now = Date.now();
        const dt = Math.min(2.0, Math.max(0.01, (now - lastLarpTickTime) / 1000));
        lastLarpTickTime = now;
        tickAuraLarpLogic(dt);
        if (!isAuraLarpModeActive) {
            ensureAuraLarpEntryButton();
        }
    }, 100);

    setInterval(function () {
        if (!isAuraLarpModeActive) return;
        if (activeLarpSubTab === 'leaderboard') {
            renderLarpLeaderboardList();
        } else if (activeLarpSubTab === 'room') {
            if (activeRoomStep === 20) renderSnowLeaderboardList();
            else if (activeRoomStep === 30) renderTrashLeaderboardList();
            else if (activeRoomStep === 50) renderFeatherLeaderboardList();
            else if (activeRoomStep === 70 || activeRoomStep === 230) renderVitaminLeaderboardList();
            else if (activeRoomStep === 120) renderStoneLeaderboardList();
            else if (activeRoomStep === 140) renderFireSnowLeaderboardList();
            else if (activeRoomStep === 150) renderOrangutanHeadLeaderboardList();
            else if ([170, 190, 200, 220, 240, 250].includes(activeRoomStep)) renderAdvancedRoomLeaderboards();
        }
    }, 3000);

    window.addEventListener('beforeunload', function () {
        persistAuraLarpState(false);
    });

    const prevOnMainGameLoaded = window.onMainGameLoaded;
    window.onMainGameLoaded = function (rootStateArg) {
        if (typeof prevOnMainGameLoaded === 'function') {
            prevOnMainGameLoaded(rootStateArg);
        }
        const s = initAuraLarpMonsterState();
        ensureAddedContentState(s);
        attachStateToRoot(s);
        if (typeof window.syncFullAccountToFirebase === 'function') {
            window.syncFullAccountToFirebase();
        }
        injectAuraLarpStyles();
        injectAddedRoomStyles();
        ensureAuraLarpEntryButton();
        if (s.wasActive) {
            enterAuraLarpMonsterMode();
        } else {
            verifyGlobalTimeAndApplyOfflineProgress();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { injectAddedRoomStyles(); ensureAuraLarpEntryButton(); });
    } else {
        injectAddedRoomStyles();
        ensureAuraLarpEntryButton();
    }

    // Експорт усіх публічних методів у window
    window.initAuraLarpMonsterState = initAuraLarpMonsterState;
    window.ensureAuraLarpEntryButton = ensureAuraLarpEntryButton;
    window.enterAuraLarpMonsterMode = enterAuraLarpMonsterMode;
    window.exitAuraLarpMonsterMode = exitAuraLarpMonsterMode;
    window.switchAuraLarpSubTab = switchAuraLarpSubTab;
    window.switchAuraLarpLeaderboardType = switchLeaderboardType;

    window.unlockNextAuraLarpStep = unlockNextStep;
    window.moveAuraLarpToStep = moveToStep;
    window.teleportAuraLarpToStep = teleportToRoomStep;
    window.openAuraLarpRoomAtStep = openRoomAtStep;
    window.goToRoom20FromStorm = goToRoom20FromStorm;

    // Кімната 10
    window.buyAuraLarpRoomUpgrade = buyRoomMultiplierUpgrade;
    // Кімната 20
    window.buyAuraLarpSnowMult = buySnowMultUpgrade;
    window.buyAuraLarpSnowSpeed = buySnowSpeedUpgrade;
    window.buyAuraLarpSnowLarp = buySnowLarpUpgrade;
    // Кімната 30
    window.buyAuraLarpTrashMult = buyTrashMultUpgrade;
    window.buyAuraLarpTrashSpeed = buyTrashSpeedUpgrade;
    window.buyAuraLarpTrashLarp = buyTrashLarpUpgrade;
    // Кімната 40
    window.buyAuraLarpStepSpeed = buyStepSpeedUpgrade;
    window.buyAuraLarpOfflineUpgrade = buyOfflineLarpUpgrade;
    // Кімната 50
    window.attackAuraLarpChicken = attackChickenMob;
    window.buyAuraLarpFeatherMult = buyFeatherMultUpgrade;
    window.buyAuraLarpFeatherLarp = buyFeatherLarpUpgrade;
    // Кімната 60
    window.buyAuraLarpGoldSnow = buyGoldSnowUpgrade;
    window.buyAuraLarpEmeraldSnow = buyEmeraldSnowUpgrade;
    window.buyAuraLarpGoldTrash = buyGoldTrashUpgrade;
    window.buyAuraLarpEmeraldTrash = buyEmeraldTrashUpgrade;
    // Кімната 70
    window.buyAuraLarpVitaminMult = buyVitaminMultUpgrade;
    window.buyAuraLarpMergeLv2 = buyMergeLv2Upgrade;
    window.buyAuraLarpMergeLarp = buyMergeLarpUpgrade;
    // Кімната 80
    window.activateAuraLarpSnowstorm = activateSnowstorm;
    window.buyAuraLarpStormDuration = buyStormDurationUpgrade;
    window.buyAuraLarpStormCooldown = buyStormCooldownUpgrade;
    window.buyAuraLarpStormSpeed = buyStormSpeedUpgrade;
    // Кімната 90
    window.buyAuraLarpMobDamage = buyMobDamageUpgrade;
    window.buyAuraLarpMobRespawn = buyMobRespawnUpgrade;
    // Кімната 110
    window.activateAuraLarpCleaner = activateRoomCleaner;
    window.buyAuraLarpCleanerDuration = buyCleanerDurationUpgrade;
    // Кімната 120
    window.useAuraLarpDrillTool = useDrillTool;
    window.unlockAuraLarpDrill2 = unlockDrillTool2;
    window.buyAuraLarpStoneMult = buyStoneMultUpgrade;
    window.buyAuraLarpStoneLarp = buyStoneLarpUpgrade;
    window.buyAuraLarpDrill1Cd = buyDrill1CdUpgrade;
    window.buyAuraLarpDrill2Cd = buyDrill2CdUpgrade;
    window.buyAuraLarpDrill3Cd = buyDrill3CdUpgrade;
    window.buyAuraLarpDrill4Cd = buyDrill4CdUpgrade;
    // Кімната 130
    window.activateAuraLarpTeleporter = activateTeleporter;
    window.buyAuraLarpTeleportDuration = buyTeleportDurationUpgrade;
    window.buyAuraLarpTeleportCooldown = buyTeleportCooldownUpgrade;
    window.buyAuraLarpTeleportTravel = buyTeleportTravelUpgrade;
    // Кімната 140
    window.exchangeSnowForFireSnow = exchangeSnowForFireSnow;
    window.buyAuraLarpFireSnowMult = buyFireSnowMultUpgrade;
    window.buyAuraLarpFireSnowSnowBoost = buyFireSnowSnowBoostUpgrade;
    window.buyAuraLarpFireSnowLarp = buyFireSnowLarpUpgrade;
    // Кімната 150
    window.hitAuraLarpOrangutanBtn = hitOrangutanButton;
    window.onAuraLarpOrangutanDirectClick = onOrangutanDirectClick;
    window.throwOrangutanBomb = throwOrangutanBomb;
    window.buyAuraLarpOrangutanHeadMult = buyOrangutanHeadMultUpgrade;
    window.buyAuraLarpOrangutanBombCost = buyOrangutanBombCostUpgrade;
    window.buyAuraLarpOrangutanLarp = buyOrangutanLarpUpgrade;
    // Кімната 160
    window.buyAuraLarpRoosterChance = buyRoosterChanceUpgrade;
    window.buyAuraLarpGoldenRoosterChance = buyGoldenRoosterChanceUpgrade;
    // Кімната 170 — титули
    window.openAuraLarpTitleOnce = openTitleOnce;
    window.toggleAuraLarpTitleAuto = toggleTitleAuto;
    window.buyAuraLarpTitleSpeed = buyTitleSpeedUpgrade;
    window.toggleAuraLarpTitleInventory = toggleTitleInventory;
    window.selectAuraLarpTitle = selectTitle;
    window.toggleAuraLarpFishIndex = toggleFishIndex;
    // Кімната 180 — переробка та крафт
    window.recycleAuraLarpMaterials = recycleMaterials;
    window.startAuraLarpCraft = startAdvancedCraft;
    // Кімната 190 — магія
    window.buyAuraLarpMagicMult = buyMagicMultiplier;
    window.buyAuraLarpMagicLarp = buyMagicLarpUpgrade;
    // Кімната 200 — зілля
    window.brewAuraLarpPotion = brewPotion;
    window.useAuraLarpPotion = usePotion;
    // Кімната 220 — риболовля
    window.castOrReelAuraLarpFishing = castOrReelFishing;
    window.buyAuraLarpFishMult = buyFishMultiplier;
    window.buyAuraLarpFishLarp = buyFishLarpUpgrade;

    // Службові функції
    window.retryAuraLarpGlobalTime = verifyGlobalTimeAndApplyOfflineProgress;
    window.dismissAuraLarpOfflineReport = dismissOfflineReport;
})();

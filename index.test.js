const utils = require('./index')

describe('[Görev 1] nesneyiTrimle', () => {
  test('[1] propları trimlenmiş bir nesne döndürüyor', () => {
    // ÖRNEK
    const input = { foo: '  foo ', bar: 'bar ', baz: ' baz' }
    const expected = { foo: 'foo', bar: 'bar', baz: 'baz' }
    const actual = utils.nesneyiTrimle(input)
    expect(actual).toEqual(expected)
  })
})

describe('[Görev 2] verileniTrimle', () => {
  test('[3] verilen propu trimliyor', () => {
    const input = { isim: '  Selen  ', yas: '25' };

    const actual = utils.verileniTrimle(input, 'isim');

    expect(actual.isim).toBe('Selen');
  });
  test('[4] verilen dışındaki proplar trimlenmeden döndürülüyor', () => {
    const input = {
      isim: '  Selen  ',
      yas: ' 25 '
    };

    const actual = utils.verileniTrimle(input, 'isim');

    expect(actual.yas).toBe(' 25 ');
  });
})

describe('[Görev 3] enBuyukTamsayiyiBul', () => {
  test('[5] bir dizi nesne içindeki en büyük tamsayiyi döndürüyor', () => {
    const input = [
      { tamsayi: 5 },
      { tamsayi: 12 },
      { tamsayi: 8 }
    ];

    const actual = utils.enBuyukTamsayiyiBul(input);

    expect(actual).toBe(12);
  });
})

describe('[Görev 4] Sayici', () => {
  let sayici
  beforeEach(() => {
    sayici = new utils.Sayici(3) // her test yeni bir sayı ile başlatılıyor
  })
  test('[6] sayici.asagiSay ilk çağırılışında başlangıç sayısını yapıyor', () => {
    expect(sayici.asagiSay()).toBe(3);
  });
  test('[7] sayici.asagiSay İKİNCİ çağırılışında başlangıç eksi 1 sayıyor', () => {
    sayici.asagiSay();

    expect(sayici.asagiSay()).toBe(2);
  });
  test('[8] sayıcı sonunda sıfıra ulaşır ama daha aşağı saymaz', () => {
    sayici.asagiSay();
    sayici.asagiSay();
    sayici.asagiSay();
    sayici.asagiSay();

    expect(sayici.asagiSay()).toBe(0);
  });
})

describe('[Görev 5] Mevsimler', () => {
  let mevsimler
  beforeEach(() => {
    mevsimler = new utils.Mevsimler() // her test yeni bir mevsimle başlar
  })
  test('[9] mevsimler.sonraki İLK çağırılışında "yaz" döndürüyor', () => {
    expect(mevsimler.sonraki()).toBe("yaz");
  });
  test('[10] mevsimler.sonraki İKİNCİ çağırılışında "sonbahar" döndürüyor', () => {
    mevsimler.sonraki();

    expect(mevsimler.sonraki()).toBe("sonbahar");
  });
  test('[11] mevsimler.sonraki ÜÇÜNCÜ çağırılışında "kış" döndürüyor', () => {
    mevsimler.sonraki();
    mevsimler.sonraki();

    expect(mevsimler.sonraki()).toBe("kış");
  });
  test('[12] mevsimler.sonraki DÖRDÜNCÜ çağırılışında "ilkbahar" döndürüyor', () => {
    mevsimler.sonraki();
    mevsimler.sonraki();
    mevsimler.sonraki();

    expect(mevsimler.sonraki()).toBe("ilkbahar");
  });
  test('[13] mevsimler.sonraki BEŞİNCİ çağırılışında "yaz" döndürüyor', () => {
    mevsimler.sonraki();
    mevsimler.sonraki();
    mevsimler.sonraki();
    mevsimler.sonraki();

    expect(mevsimler.sonraki()).toBe("yaz");
  });
  test('[14] mevsimler.sonraki KIRKINCI çağırılışında "ilkbahar" döndürüyor', () => {
    let sonuc;

    for (let i = 0; i < 40; i++) {
      sonuc = mevsimler.sonraki();
    }

    expect(sonuc).toBe("ilkbahar");
  });
})

describe('[Görev 6] Araba', () => {
  let focus
  beforeEach(() => {
    focus = new utils.Araba('focus', 20, 30) // her test yeni bir araba oluşturur
  })
  test('[15] arabayı sürünce güncellenmiş odometer döndürüyor', () => {
    expect(focus.sur(100)).toBe(100);
  });
  test('[16] arabayı sürmek benzin tüketiyor', () => {
    focus.sur(300);

    expect(focus.depo).toBe(10);
  });
  test('[17] benzinalma arabayı sürmeye izin veriyor', () => {
    focus.sur(600);

    expect(focus.sur(1)).toBe(600);

    focus.benzinal(10);

    expect(focus.sur(300)).toBe(900);
  });
  test('[18] dolu depoya benzin alma etki etmiyor', () => {
    expect(focus.benzinal(99)).toBe(600);
  });
})

describe('[Görev 7] asenkronCiftSayi', () => {
  test('[19] bir çift sayı verilirse true çözümlüyor', async () => {
    const sonuc = await utils.asenkronCiftSayi(8);

    expect(sonuc).toBe(true);
  });
  test('[20] tek sayı verilirse false çözümlüyor', async () => {
    const sonuc = await utils.asenkronCiftSayi(5);

    expect(sonuc).toBe(false);
  });
})

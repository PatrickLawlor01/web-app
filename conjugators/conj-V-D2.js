export class Conjugator_V_D2_e {

    constructor(r1, r2, r3) {
        this.r1 = r1;
        this.r2 = r2;
        this.r3 = r3;
    }

    activeParticiple = () => `muta${this.r1}a${this.r2}${this.r2}in`;
    passiveParticiple = () => `muta${this.r1}a${this.r2}${this.r2}an`;

    past = {
        ms3: () => `ta${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `ta${this.r1}a${this.r2}${this.r2}ayaa`,
        mp3: () => `ta${this.r1}a${this.r2}${this.r2}aw`,
        fs3: () => `ta${this.r1}a${this.r2}${this.r2}at`,
        fd3: () => `ta${this.r1}a${this.r2}${this.r2}ataa`,
        fp3: () => `ta${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `ta${this.r1}a${this.r2}${this.r2}ayta`,
        d2: () => `ta${this.r1}a${this.r2}${this.r2}aytumaa`,
        mp2: () => `ta${this.r1}a${this.r2}${this.r2}aytum`,
        fs2: () => `ta${this.r1}a${this.r2}${this.r2}ayti`,
        fp2: () => `ta${this.r1}${this.r2}a${this.r2}aytunna`,
        s1: () => `ta${this.r1}a${this.r2}${this.r2}aytu`,
        p1: () => `ta${this.r1}a${this.r2}${this.r2}aynaa`
    };

    present = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}ayaani`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}awna`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}aa`,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}ayaani`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}aa`,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}ayaani`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}awna`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}ayna`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}aa`,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}aa`
    };

    nasbActive = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}ayaa`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}aw`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}aa`,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}ayaa`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}aa`,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}ayaa`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}aw`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}ay`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}aa`,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}aa`
    };

    jasmActive = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}a`,
        ms3a: () => null,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}ayaa`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}aw`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}a`,
        fs3a: () => null,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}ayaa`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}a`,
        ms2a: () => null,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}ayaa`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}aw`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}ay`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}a`,
        s1a: () => null,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}a`,
        p1a: () => null
    };

    future = {
        ms3: () => `sayata${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `sayata${this.r1}a${this.r2}${this.r2}ayaani`,
        mp3: () => `sayata${this.r1}a${this.r2}${this.r2}awna`,
        fs3: () => `satata${this.r1}a${this.r2}${this.r2}aa`,
        fd3: () => `satata${this.r1}a${this.r2}${this.r2}ayaani`,
        fp3: () => `sayata${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `satata${this.r1}a${this.r2}${this.r2}aa`,
        d2: () => `satata${this.r1}a${this.r2}${this.r2}ayaani`,
        mp2: () => `satata${this.r1}a${this.r2}${this.r2}awna`,
        fs2: () => `satata${this.r1}a${this.r2}${this.r2}ayna`,
        fp2: () => `satata${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `sa^ata${this.r1}a${this.r2}${this.r2}aa`,
        p1: () => `sanata${this.r1}a${this.r2}${this.r2}aa`
    };

    imperative = {
        ms2: () => `ta${this.r1}a${this.r2}${this.r2}a`,
        ms2a: () => null,
        d2: () => `ta${this.r1}a${this.r2}${this.r2}ayaa`,
        d2a: () => null,
        mp2: () => `ta${this.r1}a${this.r2}${this.r2}aw`,
        mp2a: () => null,
        fs2: () => `ta${this.r1}a${this.r2}${this.r2}ay`,
        fs2a: () => null,
        fp2: () => `ta${this.r1}a${this.r2}${this.r2}ayna`,
        fp2a: () => null
    };

    pastPassive = {
        ms3: () => `tu${this.r1}u${this.r2}${this.r2}iya`,
        md3: () => `tu${this.r1}u${this.r2}${this.r2}iyaa`,
        mp3: () => `tu${this.r1}u${this.r2}${this.r2}oo`,
        fs3: () => `tu${this.r1}u${this.r2}${this.r2}iyat`,
        fd3: () => `tu${this.r1}u${this.r2}${this.r2}iyataa`,
        fp3: () => `tu${this.r1}u${this.r2}${this.r2}eena`,
        ms2: () => `tu${this.r1}u${this.r2}${this.r2}eeta`,
        d2: () => `tu${this.r1}u${this.r2}${this.r2}eetumaa`,
        mp2: () => `tu${this.r1}u${this.r2}${this.r2}eetum`,
        fs2: () => `tu${this.r1}u${this.r2}${this.r2}eeti`,
        fp2: () => `tu${this.r1}u${this.r2}${this.r2}eetunna`,
        s1: () => `tu${this.r1}u${this.r2}${this.r2}eetu`,
        p1: () => `tu${this.r1}u${this.r2}${this.r2}eenaa`
    };

    presentPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}ayaani`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}awna`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}aa`,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}ayaani`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}aa`,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}ayaani`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}awna`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}ayna`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}aa`,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}aa`
    };

    nasbPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}aa`,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}ayaa`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}aw`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}aa`,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}ayaa`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}aa`,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}ayaa`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}aw`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}ay`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}aa`,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}aa`
    }

    jasmPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}a`,
        ms3a: () => null,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}ayaa`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}aw`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}a`,
        fs3a: () => null,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}ayaa`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}ayna`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}a`,
        ms2a: () => null,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}ayaa`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}aw`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}ay`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}ayna`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}a`,
        s1a: () => null,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}a`,
        p1a: () => null
    }
}
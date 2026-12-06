export class Conjugator_V_H2_e {

    constructor(r1, r2, r3) {
        this.r1 = r1;
        this.r2 = r2;
        this.r3 = r3;
    }

    activeParticiple = () => `muta${this.r1}a${this.r2}${this.r2}i${this.r3}`;
    passiveParticiple = () => `muta${this.r1}a${this.r2}${this.r2}a${this.r3}`;

    past = {
        ms3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        md3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}at`,
        fd3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}ataa`,
        fp3: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}ta`,
        d2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}tumaa`,
        mp2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}tum`,
        fs2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}ti`,
        fp2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}tunna`,
        s1: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}tu`,
        p1: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}naa`
    };

    present = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}eena`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}a${this.r3}u`
    };

    nasbActive = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}ia${this.r3}a`,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}ee`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}a${this.r3}a`
    };

    jasmActive = {
        ms3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        ms3a: () => null,
        md3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        fs3a: () => null,
        fd3: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        fp3: () => `yata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        ms2a: () => null,
        d2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}ee`,
        fp2: () => `tata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^ata${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        s1a: () => null,
        p1: () => `nata${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        p1a: () => null
    };

    future = {
        ms3: () => `sayata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        md3: () => `sayata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp3: () => `sayata${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs3: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        fd3: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        fp3: () => `sayata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        d2: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp2: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs2: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}eena`,
        fp2: () => `satata${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `sa^ata${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        p1: () => `sanata${this.r1}a${this.r2}${this.r2}a${this.r3}u`
    };

    imperative = {
        ms2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        ms2a: () => null,
        d2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        d2a: () => null,
        mp2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        mp2a: () => null,
        fs2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}ee`,
        fs2a: () => null,
        fp2: () => `ta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        fp2a: () => null
    };

    pastPassive = {
        ms3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}a`,
        md3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}aa`,
        mp3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}oo`,
        fs3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}at`,
        fd3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}ataa`,
        fp3: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}na`,
        ms2: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}ta`,
        d2: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}tumaa`,
        mp2: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}tum`,
        fs2: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}ti`,
        fp2: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}tunna`,
        s1: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}tu`,
        p1: () => `tu${this.r1}u${this.r2}${this.r2}i${this.r3}naa`
    };

    presentPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aani`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}oona`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}eena`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}a${this.r3}u`,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}a${this.r3}u`
    };

    nasbPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}ee`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}a${this.r3}a`
    }

    jasmPassive = {
        ms3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        ms3a: () => null,
        md3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        fs3a: () => null,
        fd3: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        fp3: () => `yuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        ms2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        ms2a: () => null,
        d2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}aa`,
        mp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}oo`,
        fs2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}ee`,
        fp2: () => `tuta${this.r1}a${this.r2}${this.r2}a${this.r3}na`,
        s1: () => `^uta${this.r1}a${this.r2}${this.r2}a${this.r3}`,
        s1a: () => null,
        p1: () => `nuta${this.r1}a${this.r2}${this.r2}a${this.r3}a`,
        p1a: () => null
    }
}
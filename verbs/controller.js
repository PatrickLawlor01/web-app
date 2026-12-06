import ejs from 'ejs';
import { getVerbs, getVerb } from '../model.js';

import { Conjugator_I_S1_e } from '../conjugators/conj-I-S1.js';
import { Conjugator_I_S2_e } from '../conjugators/conj-I-S2.js';
import { Conjugator_I_S3_e } from '../conjugators/conj-I-S3.js';
import { Conjugator_I_S4_e } from '../conjugators/conj-I-S4.js';
import { Conjugator_I_S5_e } from '../conjugators/conj-I-S5.js';
import { Conjugator_I_S8_e } from '../conjugators/conj-I-S8.js';
import { Conjugator_I_Z1_e } from '../conjugators/conj-I-Z1.js';
import { Conjugator_I_Z2_e } from '../conjugators/conj-I-Z2.js';
import { Conjugator_I_Z4_e } from '../conjugators/conj-I-Z4.js';
import { Conjugator_I_Z6_e } from '../conjugators/conj-I-Z6.js';
import { Conjugator_I_Z9_e } from '../conjugators/conj-I-Z9.js';
import { Conjugator_I_ZC_e } from '../conjugators/conj-I-ZC.js';
import { Conjugator_I_G1_e } from '../conjugators/conj-I-G1.js';
import { Conjugator_I_G2_e } from '../conjugators/conj-I-G2.js';
import { Conjugator_I_G3_e } from '../conjugators/conj-I-G3.js';
import { Conjugator_I_G4_e } from '../conjugators/conj-I-G4.js';
import { Conjugator_I_A1_e } from '../conjugators/conj-I-A1.js';
import { Conjugator_I_A2_e } from '../conjugators/conj-I-A2.js';
import { Conjugator_I_A3_e } from '../conjugators/conj-I-A3.js';
import { Conjugator_I_H1_e } from '../conjugators/conj-I-H1.js';
import { Conjugator_I_H3_e } from '../conjugators/conj-I-H3.js';
import { Conjugator_I_H4_e } from '../conjugators/conj-I-H4.js';
import { Conjugator_I_H5_e } from '../conjugators/conj-I-H5.js';
import { Conjugator_I_H6_e } from '../conjugators/conj-I-H6.js';
import { Conjugator_I_D1_e } from '../conjugators/conj-I-D1.js';
import { Conjugator_I_D2_e } from '../conjugators/conj-I-D2.js';
import { Conjugator_I_D3_e } from '../conjugators/conj-I-D3.js';
import { Conjugator_I_D4_e } from '../conjugators/conj-I-D4.js';
import { Conjugator_I_W1_e } from '../conjugators/conj-I-W1.js';
import { Conjugator_I_W2_e } from '../conjugators/conj-I-W2.js';
import { Conjugator_I_W3_e } from '../conjugators/conj-I-W3.js';
import { Conjugator_I_W5_e } from '../conjugators/conj-I-W5.js';
import { Conjugator_I_W6_e } from '../conjugators/conj-I-W6.js';
import { Conjugator_I_W7_e } from '../conjugators/conj-I-W7.js';
import { Conjugator_I_W8_e } from '../conjugators/conj-I-W8.js';
import { Conjugator_I_W9_e } from '../conjugators/conj-I-W9.js';
import { Conjugator_I_WA_e } from '../conjugators/conj-I-WA.js';
import { Conjugator_I_WB_e } from '../conjugators/conj-I-WB.js';
import { Conjugator_II_S1_e } from '../conjugators/conj-II-S1.js';
import { Conjugator_II_Z1_e } from '../conjugators/conj-II-Z1.js';
import { Conjugator_II_A2_e } from '../conjugators/conj-II-A2.js';
import { Conjugator_II_H2_e } from '../conjugators/conj-II-H2.js';
import { Conjugator_II_D1_e } from '../conjugators/conj-II-D1.js';
import { Conjugator_II_W1_e } from '../conjugators/conj-II-W1.js';
import { Conjugator_II_W3_e } from '../conjugators/conj-II-W3.js';
import { Conjugator_II_W5_e } from '../conjugators/conj-II-W5.js';
import { Conjugator_II_W6_e } from '../conjugators/conj-II-W6.js';
import { Conjugator_III_S1_e } from '../conjugators/conj-III-S1.js';
import { Conjugator_III_Z1_e } from '../conjugators/conj-III-Z1.js';
import { Conjugator_III_G1_e } from '../conjugators/conj-III-G1.js';
import { Conjugator_IV_S1_e } from '../conjugators/conj-IV-S1.js';
import { Conjugator_IV_Z3_e } from '../conjugators/conj-IV-Z3.js';
import { Conjugator_IV_G1_e } from '../conjugators/conj-IV-G1.js';
import { Conjugator_IV_A1_e } from '../conjugators/conj-IV-A1.js';
import { Conjugator_IV_A2_e } from '../conjugators/conj-IV-A2.js';
import { Conjugator_IV_H1_e } from '../conjugators/conj-IV-H1.js';
import { Conjugator_IV_H2_e } from '../conjugators/conj-IV-H2.js';
import { Conjugator_IV_D1_e } from '../conjugators/conj-IV-D1.js';
import { Conjugator_IV_D2_e } from '../conjugators/conj-IV-D2.js';
import { Conjugator_IV_W1_e } from '../conjugators/conj-IV-W1.js';
import { Conjugator_IV_W4_e } from '../conjugators/conj-IV-W4.js';
import { Conjugator_V_S1_e } from '../conjugators/conj-V-S1.js';
import { Conjugator_V_A1_e } from '../conjugators/conj-V-A1.js';
import { Conjugator_V_H2_e } from '../conjugators/conj-V-H2.js';
import { Conjugator_V_D2_e } from '../conjugators/conj-V-D2.js';
import { Conjugator_V_W1_e } from '../conjugators/conj-V-W1.js';


const conjMap = {
    'I-S1': Conjugator_I_S1_e,
    'I-S2': Conjugator_I_S2_e,
    'I-S3': Conjugator_I_S3_e,
    'I-S4': Conjugator_I_S4_e,
    'I-S5': Conjugator_I_S5_e,
    'I-S8': Conjugator_I_S8_e,
    'I-Z1': Conjugator_I_Z1_e,
    'I-Z2': Conjugator_I_Z2_e,
    'I-Z4': Conjugator_I_Z4_e,
    'I-Z6': Conjugator_I_Z6_e,
    'I-Z9': Conjugator_I_Z9_e,
    'I-ZC': Conjugator_I_ZC_e,
    'I-G1': Conjugator_I_G1_e,
    'I-G2': Conjugator_I_G2_e,
    'I-G3': Conjugator_I_G3_e,
    'I-G4': Conjugator_I_G4_e,
    'I-A1': Conjugator_I_A1_e,
    'I-A2': Conjugator_I_A2_e,
    'I-A3': Conjugator_I_A3_e,
    'I-H1': Conjugator_I_H1_e,
    'I-H3': Conjugator_I_H3_e,
    'I-H4': Conjugator_I_H4_e,
    'I-H5': Conjugator_I_H5_e,
    'I-H6': Conjugator_I_H6_e,
    'I-D1': Conjugator_I_D1_e,
    'I-D2': Conjugator_I_D2_e,
    'I-D3': Conjugator_I_D3_e,
    'I-D4': Conjugator_I_D4_e,
    'I-W1': Conjugator_I_W1_e,
    'I-W2': Conjugator_I_W2_e,
    'I-W3': Conjugator_I_W3_e,
    'I-W5': Conjugator_I_W5_e,
    'I-W6': Conjugator_I_W6_e,
    'I-W7': Conjugator_I_W7_e,
    'I-W8': Conjugator_I_W8_e,
    'I-W9': Conjugator_I_W9_e,
    'I-WA': Conjugator_I_WA_e,
    'I-WB': Conjugator_I_WB_e,
    'II-S1': Conjugator_II_S1_e,
    'II-Z1': Conjugator_II_Z1_e,
    'II-A2': Conjugator_II_A2_e,
    'II-H2': Conjugator_II_H2_e,
    'II-D1': Conjugator_II_D1_e,
    'II-W1': Conjugator_II_W1_e,
    'II-W3': Conjugator_II_W3_e,
    'II-W5': Conjugator_II_W5_e,
    'II-W6': Conjugator_II_W6_e,
    'III-S1': Conjugator_III_S1_e,
    'III-Z1': Conjugator_III_Z1_e,
    'III-G1': Conjugator_III_G1_e,
    'IV-S1': Conjugator_IV_S1_e,
    'IV-Z3': Conjugator_IV_Z3_e,
    'IV-G1': Conjugator_IV_G1_e,
    'IV-A1': Conjugator_IV_A1_e,
    'IV-A2': Conjugator_IV_A2_e,
    'IV-H1': Conjugator_IV_H1_e,
    'IV-H2': Conjugator_IV_H2_e,
    'IV-D1': Conjugator_IV_D1_e,
    'IV-D2': Conjugator_IV_D2_e,
    'IV-W1': Conjugator_IV_W1_e,
    'IV-W4': Conjugator_IV_W4_e,
    'V-S1': Conjugator_V_S1_e,
    'V-A1': Conjugator_V_A1_e,
    'V-H2': Conjugator_V_H2_e,
    'V-D2': Conjugator_V_D2_e,
    'V-W1': Conjugator_V_W1_e
};


export async function getVerbAction(req, res) {

    const category = req.query.category ?? null; 

    if (category) {
        
        const data = await getVerbs(category);
    
        ejs.renderFile('verbs/verbs.ejs', {category: category, data: data}, (err, html) => {
            if (err) {
                console.log(err);
            }
            res.send(html);
        });
    }
    else {
        res.send('Error: Category not provided.')
    }
}


export async function getVerbConjAction(req, res) {

    const id = req.params.id;

    if (id) {
        
        const data = await getVerb(id);

        if (data.length > 0) {

            const { category, root1_e: r1, root2_e: r2, root3_e: r3 } = data[0];

            const conjugatorClass = conjMap[category];
            const conjugator = new conjugatorClass(r1, r2, r3);

            ejs.renderFile('verbs/verb.ejs', {data: data[0], conj: conjugator}, (err, html) => {
                if (err) {
                    console.log(err);
                }
                res.send(html);
            });
        }
        else {
            res.send('Error: No record found matching this ID number.')
        }
    } 
    else {
        res.send('Error: No ID provided');
    }
}
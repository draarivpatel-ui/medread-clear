export const ENGINE_VERSION = "1.0.0";
export const EDUCATIONAL_DISCLAIMER = "Educational literacy tool only — not medical advice or diagnosis.";
export const PANEL_ORDER = Object.freeze(["CBC", "CMP", "Lipid"]);

export const STATUS_META = Object.freeze({
  low: Object.freeze({
    label: "Below reference band",
    shortLabel: "LOW",
    icon: "▼",
    direction: "low"
  }),
  normal: Object.freeze({
    label: "Within reference band",
    shortLabel: "IN BAND",
    icon: "●",
    direction: "normal"
  }),
  high: Object.freeze({
    label: "Above reference band",
    shortLabel: "HIGH",
    icon: "▲",
    direction: "high"
  })
});

export const BIOMARKERS = Object.freeze([
  {
    id: "wbc",
    panel: "CBC",
    displayName: "White blood cell count",
    displayNameEs: "Recuento de glóbulos blancos",
    shortName: "WBC",
    unit: "10^3/µL",
    precision: 1,
    reference: { low: 4.0, high: 11.0 },
    aliases: ["wbc", "white blood cell", "white blood cells", "white blood cell count", "leukocyte", "leukocytes", "leukocyte count", "globulos blancos", "leucocitos"],
    explanation: {
      en: "White blood cells help the body respond to germs and inflammation. This count shows how many of these defender cells are in a small amount of blood.",
      es: "Los glóbulos blancos ayudan al cuerpo a responder a gérmenes e inflamación. Este recuento muestra cuántas de estas células defensoras hay en una pequeña cantidad de sangre."
    },
    questions: {
      low: {
        en: [
          "Could this low white blood cell count make infections harder to fight?",
          "Should the CBC be repeated or checked with other infection or medicine-related tests?"
        ],
        es: [
          "¿Podría este recuento bajo de glóbulos blancos hacer que sea más difícil combatir infecciones?",
          "¿Se debe repetir el hemograma o revisarlo junto con otras pruebas de infección o medicamentos?"
        ]
      },
      high: {
        en: [
          "Could this high white blood cell count be linked to infection, inflammation, stress, or a medicine?",
          "What symptoms or follow-up tests would help explain why it is high?"
        ],
        es: [
          "¿Podría este recuento alto de glóbulos blancos estar relacionado con infección, inflamación, estrés o un medicamento?",
          "¿Qué síntomas o pruebas de seguimiento ayudarían a explicar por qué está alto?"
        ]
      }
    }
  },
  {
    id: "rbc",
    panel: "CBC",
    displayName: "Red blood cell count",
    displayNameEs: "Recuento de glóbulos rojos",
    shortName: "RBC",
    unit: "10^6/µL",
    precision: 2,
    reference: { low: 4.2, high: 5.9 },
    aliases: ["rbc", "red blood cell", "red blood cells", "red blood cell count", "erythrocyte", "erythrocytes", "globulos rojos", "eritrocitos"],
    explanation: {
      en: "Red blood cells carry oxygen from the lungs to the rest of the body. This count shows how many oxygen-carrying cells are present.",
      es: "Los glóbulos rojos llevan oxígeno de los pulmones al resto del cuerpo. Este recuento muestra cuántas células transportadoras de oxígeno hay."
    },
    questions: {
      low: {
        en: [
          "Could this low red blood cell count be related to anemia or blood loss?",
          "Would iron, vitamin B12, folate, or other tests help find the cause?"
        ],
        es: [
          "¿Podría este recuento bajo de glóbulos rojos estar relacionado con anemia o pérdida de sangre?",
          "¿Ayudarían las pruebas de hierro, vitamina B12, folato u otras pruebas a encontrar la causa?"
        ]
      },
      high: {
        en: [
          "What can cause a high red blood cell count, such as dehydration or living at high altitude?",
          "Should this result be repeated or checked along with hemoglobin and hematocrit?"
        ],
        es: [
          "¿Qué puede causar un recuento alto de glóbulos rojos, como deshidratación o vivir a gran altura?",
          "¿Se debe repetir este resultado o revisarlo junto con hemoglobina y hematocrito?"
        ]
      }
    }
  },
  {
    id: "hemoglobin",
    panel: "CBC",
    displayName: "Hemoglobin",
    displayNameEs: "Hemoglobina",
    shortName: "Hgb",
    unit: "g/dL",
    precision: 1,
    reference: { low: 12.0, high: 17.5 },
    aliases: ["hgb", "hb", "hemoglobin", "haemoglobin", "hemoglobina"],
    explanation: {
      en: "Hemoglobin is the protein inside red blood cells that carries oxygen. Low levels can be linked with tiredness, weakness, or shortness of breath.",
      es: "La hemoglobina es la proteína dentro de los glóbulos rojos que transporta oxígeno. Los niveles bajos pueden estar relacionados con cansancio, debilidad o falta de aire."
    },
    questions: {
      low: {
        en: [
          "Could low hemoglobin explain tiredness, dizziness, pale skin, or shortness of breath?",
          "What tests can help find the cause, such as iron studies or a repeat CBC?"
        ],
        es: [
          "¿Podría la hemoglobina baja explicar cansancio, mareo, piel pálida o falta de aire?",
          "¿Qué pruebas pueden ayudar a encontrar la causa, como estudios de hierro o un hemograma repetido?"
        ]
      },
      high: {
        en: [
          "Could dehydration, smoking, altitude, or another condition be raising hemoglobin?",
          "Should this result be checked again or reviewed with hematocrit and red blood cell count?"
        ],
        es: [
          "¿Podrían la deshidratación, fumar, la altura u otra condición estar elevando la hemoglobina?",
          "¿Se debe revisar este resultado de nuevo o analizarlo junto con hematocrito y recuento de glóbulos rojos?"
        ]
      }
    }
  },
  {
    id: "hematocrit",
    panel: "CBC",
    displayName: "Hematocrit",
    displayNameEs: "Hematocrito",
    shortName: "Hct",
    unit: "%",
    precision: 1,
    reference: { low: 36.0, high: 50.0 },
    aliases: ["hct", "hematocrit", "haematocrit", "packed cell volume", "pcv", "hematocrito"],
    explanation: {
      en: "Hematocrit shows what share of the blood is made up of red blood cells. It helps show how much oxygen-carrying material the blood contains.",
      es: "El hematocrito muestra qué parte de la sangre está formada por glóbulos rojos. Ayuda a mostrar cuánto material transportador de oxígeno contiene la sangre."
    },
    questions: {
      low: {
        en: [
          "Does this low hematocrit fit with anemia, blood loss, or low iron?",
          "Should it be compared with hemoglobin, red blood cell count, and MCV?"
        ],
        es: [
          "¿Este hematocrito bajo concuerda con anemia, pérdida de sangre o hierro bajo?",
          "¿Se debe comparar con hemoglobina, recuento de glóbulos rojos y VCM?"
        ]
      },
      high: {
        en: [
          "Could dehydration or another condition make the blood look more concentrated?",
          "Should this result be repeated after reviewing fluids, medicines, and health history?"
        ],
        es: [
          "¿Podría la deshidratación u otra condición hacer que la sangre parezca más concentrada?",
          "¿Se debe repetir este resultado después de revisar líquidos, medicamentos e historia de salud?"
        ]
      }
    }
  },
  {
    id: "mcv",
    panel: "CBC",
    displayName: "Mean corpuscular volume",
    displayNameEs: "Volumen corpuscular medio",
    shortName: "MCV",
    unit: "fL",
    precision: 1,
    reference: { low: 80.0, high: 100.0 },
    aliases: ["mcv", "mean corpuscular volume", "mean cell volume", "volumen corpuscular medio", "vcm"],
    explanation: {
      en: "MCV describes the average size of red blood cells. Smaller or larger cells can give clues about iron or vitamin levels.",
      es: "El VCM describe el tamaño promedio de los glóbulos rojos. Células más pequeñas o más grandes pueden dar pistas sobre niveles de hierro o vitaminas."
    },
    questions: {
      low: {
        en: [
          "Could small red blood cells point toward low iron or another inherited red cell trait?",
          "Would iron studies or other follow-up tests help clarify the pattern?"
        ],
        es: [
          "¿Podrían los glóbulos rojos pequeños apuntar a hierro bajo u otro rasgo heredado de los glóbulos rojos?",
          "¿Ayudarían los estudios de hierro u otras pruebas de seguimiento a aclarar el patrón?"
        ]
      },
      high: {
        en: [
          "Could large red blood cells be linked to vitamin B12, folate, alcohol, or a medicine?",
          "Should vitamin levels or a repeat CBC be part of the follow-up plan?"
        ],
        es: [
          "¿Podrían los glóbulos rojos grandes estar relacionados con vitamina B12, folato, alcohol o un medicamento?",
          "¿Deben los niveles de vitaminas o un hemograma repetido formar parte del plan de seguimiento?"
        ]
      }
    }
  },
  {
    id: "platelets",
    panel: "CBC",
    displayName: "Platelet count",
    displayNameEs: "Recuento de plaquetas",
    shortName: "Platelets",
    unit: "10^3/µL",
    precision: 0,
    reference: { low: 150, high: 400 },
    aliases: ["platelet", "platelets", "plt", "platelet count", "thrombocyte", "thrombocytes", "plaquetas"],
    explanation: {
      en: "Platelets are tiny cell pieces that help blood form clots and stop bleeding. This count shows how many are circulating.",
      es: "Las plaquetas son pequeños fragmentos de células que ayudan a la sangre a formar coágulos y detener el sangrado. Este recuento muestra cuántas están circulando."
    },
    questions: {
      low: {
        en: [
          "Could this low platelet count increase bruising or bleeding?",
          "Should the result be repeated or reviewed with medicines, infections, or immune conditions in mind?"
        ],
        es: [
          "¿Podría este recuento bajo de plaquetas aumentar moretones o sangrado?",
          "¿Se debe repetir el resultado o revisarlo pensando en medicamentos, infecciones o condiciones inmunes?"
        ]
      },
      high: {
        en: [
          "Could this high platelet count be a temporary response to inflammation, iron deficiency, or infection?",
          "Is there any reason to check clotting risk or repeat the count?"
        ],
        es: [
          "¿Podría este recuento alto de plaquetas ser una respuesta temporal a inflamación, falta de hierro o infección?",
          "¿Hay alguna razón para revisar el riesgo de coágulos o repetir el recuento?"
        ]
      }
    }
  },
  {
    id: "glucose",
    panel: "CMP",
    displayName: "Glucose",
    displayNameEs: "Glucosa",
    shortName: "Glucose",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 70, high: 99 },
    conversion: { unit: "mmol/L", perMgDl: 1 / 18.016 },
    aliases: ["glucose", "glu", "blood glucose", "fasting glucose", "blood sugar", "glucosa", "azucar en sangre"],
    explanation: {
      en: "Glucose is the main sugar in blood and a key fuel for the body. Fasting results are often used to learn how the body manages sugar.",
      es: "La glucosa es el azúcar principal en la sangre y un combustible clave para el cuerpo. Los resultados en ayunas suelen usarse para aprender cómo el cuerpo maneja el azúcar."
    },
    questions: {
      low: {
        en: [
          "Could low glucose explain shaking, sweating, confusion, or feeling faint?",
          "Was this result fasting, and should it be repeated or reviewed with medicines and meals?"
        ],
        es: [
          "¿Podría la glucosa baja explicar temblores, sudoración, confusión o sensación de desmayo?",
          "¿Este resultado fue en ayunas y se debe repetir o revisar junto con medicamentos y comidas?"
        ]
      },
      high: {
        en: [
          "Does this glucose result suggest prediabetes or diabetes, and should it be repeated?",
          "Should we check A1C or talk about food, activity, medicines, and follow-up testing?"
        ],
        es: [
          "¿Este resultado de glucosa sugiere prediabetes o diabetes y se debe repetir?",
          "¿Debemos revisar la A1C o hablar sobre comida, actividad, medicamentos y pruebas de seguimiento?"
        ]
      }
    }
  },
  {
    id: "calcium",
    panel: "CMP",
    displayName: "Calcium",
    displayNameEs: "Calcio",
    shortName: "Calcium",
    unit: "mg/dL",
    precision: 1,
    reference: { low: 8.6, high: 10.3 },
    conversion: { unit: "mmol/L", perMgDl: 0.2495 },
    aliases: ["calcium", "ca", "calcio"],
    explanation: {
      en: "Calcium helps bones, muscles, nerves, and the heart work. Blood calcium is controlled closely, so results are often reviewed with albumin and vitamin D history.",
      es: "El calcio ayuda a que huesos, músculos, nervios y corazón funcionen. El calcio en sangre se controla de cerca, por lo que el resultado suele revisarse con albúmina y antecedentes de vitamina D."
    },
    questions: {
      low: {
        en: [
          "Could low calcium be related to vitamin D, kidney function, or albumin levels?",
          "Are symptoms such as tingling or muscle cramps important to mention?"
        ],
        es: [
          "¿Podría el calcio bajo estar relacionado con vitamina D, función renal o niveles de albúmina?",
          "¿Es importante mencionar síntomas como hormigueo o calambres musculares?"
        ]
      },
      high: {
        en: [
          "What can cause high calcium, and should the result be repeated?",
          "Should kidney function, parathyroid hormone, vitamin D, or medicines be reviewed?"
        ],
        es: [
          "¿Qué puede causar calcio alto y se debe repetir el resultado?",
          "¿Se deben revisar la función renal, la hormona paratiroidea, la vitamina D o los medicamentos?"
        ]
      }
    }
  },
  {
    id: "sodium",
    panel: "CMP",
    displayName: "Sodium",
    displayNameEs: "Sodio",
    shortName: "Sodium",
    unit: "mmol/L",
    precision: 0,
    reference: { low: 136, high: 145 },
    aliases: ["sodium", "na", "sodio"],
    explanation: {
      en: "Sodium is an electrolyte that helps control fluid balance and nerve signals. It often changes because the body has too little or too much water.",
      es: "El sodio es un electrolito que ayuda a controlar el equilibrio de líquidos y las señales nerviosas. A menudo cambia porque el cuerpo tiene muy poca o demasiada agua."
    },
    questions: {
      low: {
        en: [
          "Could low sodium be linked to fluid balance, medicines, vomiting, or another condition?",
          "Are symptoms such as headache, confusion, nausea, or weakness important to report?"
        ],
        es: [
          "¿Podría el sodio bajo estar relacionado con equilibrio de líquidos, medicamentos, vómitos u otra condición?",
          "¿Es importante informar síntomas como dolor de cabeza, confusión, náuseas o debilidad?"
        ]
      },
      high: {
        en: [
          "Could high sodium be linked to dehydration or not taking in enough water?",
          "Should fluid intake, kidney function, or medicines be reviewed?"
        ],
        es: [
          "¿Podría el sodio alto estar relacionado con deshidratación o no tomar suficiente agua?",
          "¿Se debe revisar la ingesta de líquidos, la función renal o los medicamentos?"
        ]
      }
    }
  },
  {
    id: "potassium",
    panel: "CMP",
    displayName: "Potassium",
    displayNameEs: "Potasio",
    shortName: "Potassium",
    unit: "mmol/L",
    precision: 1,
    reference: { low: 3.5, high: 5.1 },
    aliases: ["potassium", "k", "potasio"],
    explanation: {
      en: "Potassium is an electrolyte that helps nerves and muscles, including the heart, work in a steady way. Even modest changes can matter.",
      es: "El potasio es un electrolito que ayuda a que nervios y músculos, incluido el corazón, funcionen de manera estable. Incluso cambios pequeños pueden importar."
    },
    questions: {
      low: {
        en: [
          "Could low potassium be caused by vomiting, diarrhea, diuretics, or low intake?",
          "Are muscle cramps, weakness, or heart rhythm symptoms important to mention?"
        ],
        es: [
          "¿Podría el potasio bajo ser causado por vómitos, diarrea, diuréticos o baja ingesta?",
          "¿Es importante mencionar calambres musculares, debilidad o síntomas del ritmo cardíaco?"
        ]
      },
      high: {
        en: [
          "Could high potassium be linked to kidney function, medicines, or a blood sample problem?",
          "Should this result be repeated quickly or reviewed with heart symptoms in mind?"
        ],
        es: [
          "¿Podría el potasio alto estar relacionado con función renal, medicamentos o un problema con la muestra de sangre?",
          "¿Se debe repetir este resultado pronto o revisarlo pensando en síntomas del corazón?"
        ]
      }
    }
  },
  {
    id: "bun",
    panel: "CMP",
    displayName: "Blood urea nitrogen",
    displayNameEs: "Nitrógeno ureico en sangre",
    shortName: "BUN",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 7, high: 20 },
    conversion: { unit: "mmol/L", perMgDl: 0.357 },
    aliases: ["bun", "blood urea nitrogen", "urea nitrogen", "nitrogeno ureico", "urea"],
    explanation: {
      en: "BUN measures nitrogen from urea, a waste product made when the body breaks down protein. Kidneys, hydration, and diet can all affect it.",
      es: "El BUN mide el nitrógeno de la urea, un producto de desecho creado cuando el cuerpo descompone proteínas. Los riñones, la hidratación y la dieta pueden afectarlo."
    },
    questions: {
      low: {
        en: [
          "Could low BUN be related to low protein intake, liver function, or extra fluid?",
          "Does this result matter when compared with creatinine and the rest of the panel?"
        ],
        es: [
          "¿Podría el BUN bajo estar relacionado con baja ingesta de proteínas, función hepática o exceso de líquido?",
          "¿Importa este resultado cuando se compara con creatinina y el resto del panel?"
        ]
      },
      high: {
        en: [
          "Could high BUN be linked to dehydration, kidney function, bleeding, or high protein intake?",
          "Should it be compared with creatinine and repeated after reviewing fluid status?"
        ],
        es: [
          "¿Podría el BUN alto estar relacionado con deshidratación, función renal, sangrado o alta ingesta de proteínas?",
          "¿Se debe comparar con creatinina y repetir después de revisar el estado de líquidos?"
        ]
      }
    }
  },
  {
    id: "creatinine",
    panel: "CMP",
    displayName: "Creatinine",
    displayNameEs: "Creatinina",
    shortName: "Creatinine",
    unit: "mg/dL",
    precision: 2,
    reference: { low: 0.6, high: 1.3 },
    conversion: { unit: "mmol/L", perMgDl: 0.0884 },
    aliases: ["creatinine", "creat", "cr", "creatinina"],
    explanation: {
      en: "Creatinine is a waste product made by muscles. Because kidneys remove it, the result is often used with other information to estimate kidney function.",
      es: "La creatinina es un producto de desecho creado por los músculos. Como los riñones la eliminan, el resultado suele usarse con otra información para estimar la función renal."
    },
    questions: {
      low: {
        en: [
          "Could low creatinine be related to lower muscle mass or another non-kidney factor?",
          "Does this result change how kidney function should be estimated?"
        ],
        es: [
          "¿Podría la creatinina baja estar relacionada con menor masa muscular u otro factor que no sea renal?",
          "¿Este resultado cambia la forma en que se debe estimar la función renal?"
        ]
      },
      high: {
        en: [
          "Could high creatinine point toward reduced kidney function or dehydration?",
          "Should eGFR, urine tests, medicines, or repeat testing be part of the follow-up plan?"
        ],
        es: [
          "¿Podría la creatinina alta apuntar a menor función renal o deshidratación?",
          "¿Deben la eGFR, pruebas de orina, medicamentos o pruebas repetidas formar parte del plan de seguimiento?"
        ]
      }
    }
  },
  {
    id: "alt",
    panel: "CMP",
    displayName: "Alanine aminotransferase",
    displayNameEs: "Alanina aminotransferasa",
    shortName: "ALT",
    unit: "U/L",
    precision: 0,
    reference: { low: 7, high: 55 },
    aliases: ["alt", "alanine aminotransferase", "sgpt", "alanina aminotransferasa"],
    explanation: {
      en: "ALT is an enzyme found mostly in the liver. When liver cells are irritated or injured, more ALT can leak into the blood.",
      es: "La ALT es una enzima que se encuentra principalmente en el hígado. Cuando las células del hígado están irritadas o lesionadas, más ALT puede pasar a la sangre."
    },
    questions: {
      low: {
        en: [
          "Is a low ALT result meaningful in this setting, or is it usually not a concern?",
          "Should it be interpreted with the rest of the liver panel and health history?"
        ],
        es: [
          "¿Un resultado bajo de ALT tiene importancia en este caso o normalmente no es motivo de preocupación?",
          "¿Se debe interpretar con el resto del panel hepático y la historia de salud?"
        ]
      },
      high: {
        en: [
          "Could high ALT be linked to medicines, alcohol, fatty liver, infection, or muscle injury?",
          "Should liver tests be repeated or expanded with other liver markers?"
        ],
        es: [
          "¿Podría la ALT alta estar relacionada con medicamentos, alcohol, hígado graso, infección o lesión muscular?",
          "¿Se deben repetir las pruebas del hígado o ampliarlas con otros marcadores hepáticos?"
        ]
      }
    }
  },
  {
    id: "ast",
    panel: "CMP",
    displayName: "Aspartate aminotransferase",
    displayNameEs: "Aspartato aminotransferasa",
    shortName: "AST",
    unit: "U/L",
    precision: 0,
    reference: { low: 8, high: 48 },
    aliases: ["ast", "aspartate aminotransferase", "sgot", "aspartato aminotransferasa"],
    explanation: {
      en: "AST is an enzyme found in the liver, heart, muscles, and other tissues. It is helpful, but it is not specific to the liver by itself.",
      es: "La AST es una enzima que se encuentra en el hígado, el corazón, los músculos y otros tejidos. Es útil, pero no es específica del hígado por sí sola."
    },
    questions: {
      low: {
        en: [
          "Is low AST usually meaningful, or is it often just part of normal variation?",
          "Should it be viewed together with ALT and other liver-related results?"
        ],
        es: [
          "¿La AST baja suele tener importancia o a menudo es solo parte de la variación normal?",
          "¿Se debe ver junto con ALT y otros resultados relacionados con el hígado?"
        ]
      },
      high: {
        en: [
          "Could high AST come from liver irritation, muscle injury, intense exercise, or a medicine?",
          "How should AST be compared with ALT when deciding what follow-up is useful?"
        ],
        es: [
          "¿Podría la AST alta venir de irritación del hígado, lesión muscular, ejercicio intenso o un medicamento?",
          "¿Cómo se debe comparar la AST con la ALT al decidir qué seguimiento es útil?"
        ]
      }
    }
  },
  {
    id: "total_cholesterol",
    panel: "Lipid",
    displayName: "Total cholesterol",
    displayNameEs: "Colesterol total",
    shortName: "Total chol",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 100, high: 199 },
    conversion: { unit: "mmol/L", perMgDl: 1 / 38.67 },
    aliases: ["total cholesterol", "cholesterol total", "total chol", "t chol", "cholesterol", "colesterol total", "colesterol"],
    explanation: {
      en: "Total cholesterol is the combined amount of cholesterol carried by several particle types. It is a broad headline number, not the whole story.",
      es: "El colesterol total es la cantidad combinada de colesterol transportada por varios tipos de partículas. Es un número general, no toda la historia."
    },
    questions: {
      low: {
        en: [
          "Is lower total cholesterol a concern here, or is it usually helpful for heart risk?",
          "Should diet, illness, medicines, or liver health be considered when reviewing it?"
        ],
        es: [
          "¿El colesterol total más bajo es una preocupación aquí o suele ser útil para el riesgo cardíaco?",
          "¿Se deben considerar dieta, enfermedad, medicamentos o salud del hígado al revisarlo?"
        ]
      },
      high: {
        en: [
          "How much does this high total cholesterol matter after looking at LDL, HDL, and triglycerides?",
          "Should we discuss food patterns, activity, family history, and heart-risk follow-up?"
        ],
        es: [
          "¿Cuánto importa este colesterol total alto después de mirar LDL, HDL y triglicéridos?",
          "¿Debemos hablar sobre patrones de comida, actividad, historia familiar y seguimiento del riesgo cardíaco?"
        ]
      }
    }
  },
  {
    id: "ldl_cholesterol",
    panel: "Lipid",
    displayName: "LDL cholesterol",
    displayNameEs: "Colesterol LDL",
    shortName: "LDL",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 40, high: 99 },
    conversion: { unit: "mmol/L", perMgDl: 1 / 38.67 },
    aliases: ["ldl", "ldl cholesterol", "ldl chol", "low density lipoprotein", "low-density lipoprotein", "colesterol ldl"],
    explanation: {
      en: "LDL particles carry cholesterol that can build up in artery walls. Lower LDL is generally linked with lower long-term heart and stroke risk.",
      es: "Las partículas LDL transportan colesterol que puede acumularse en las paredes de las arterias. Un LDL más bajo generalmente se relaciona con menor riesgo a largo plazo de corazón y derrame cerebral."
    },
    questions: {
      low: {
        en: [
          "Is this low LDL expected because of lifestyle, medicines, or another health factor?",
          "Are there any situations where very low LDL should be reviewed?"
        ],
        es: [
          "¿Este LDL bajo se espera por estilo de vida, medicamentos u otro factor de salud?",
          "¿Hay situaciones en las que un LDL muy bajo deba revisarse?"
        ]
      },
      high: {
        en: [
          "What is the best next step for high LDL: food changes, activity, repeat testing, or treatment discussion?",
          "How do age, family history, blood pressure, and diabetes affect the meaning of this LDL?"
        ],
        es: [
          "¿Cuál es el mejor siguiente paso para el LDL alto: cambios de comida, actividad, repetir la prueba o hablar de tratamiento?",
          "¿Cómo afectan la edad, historia familiar, presión arterial y diabetes el significado de este LDL?"
        ]
      }
    }
  },
  {
    id: "hdl_cholesterol",
    panel: "Lipid",
    displayName: "HDL cholesterol",
    displayNameEs: "Colesterol HDL",
    shortName: "HDL",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 40, high: 80 },
    conversion: { unit: "mmol/L", perMgDl: 1 / 38.67 },
    aliases: ["hdl", "hdl cholesterol", "hdl chol", "high density lipoprotein", "high-density lipoprotein", "colesterol hdl"],
    explanation: {
      en: "HDL particles help move cholesterol away from artery walls. Higher HDL is often linked with lower risk, but it does not cancel out other risks.",
      es: "Las partículas HDL ayudan a mover el colesterol lejos de las paredes de las arterias. Un HDL más alto suele relacionarse con menor riesgo, pero no cancela otros riesgos."
    },
    questions: {
      low: {
        en: [
          "Could activity, smoking, food patterns, or medicines be linked to low HDL?",
          "Should the follow-up focus more on LDL, triglycerides, glucose, and overall heart risk?"
        ],
        es: [
          "¿Podrían la actividad, fumar, patrones de comida o medicamentos estar relacionados con HDL bajo?",
          "¿Debe el seguimiento centrarse más en LDL, triglicéridos, glucosa y riesgo cardíaco general?"
        ]
      },
      high: {
        en: [
          "Is high HDL a helpful sign here, or can very high HDL ever need a closer look?",
          "How should HDL be weighed against LDL and triglycerides?"
        ],
        es: [
          "¿El HDL alto es una señal útil aquí o un HDL muy alto puede necesitar una revisión más detallada?",
          "¿Cómo se debe comparar el HDL con LDL y triglicéridos?"
        ]
      }
    }
  },
  {
    id: "triglycerides",
    panel: "Lipid",
    displayName: "Triglycerides",
    displayNameEs: "Triglicéridos",
    shortName: "Triglycerides",
    unit: "mg/dL",
    precision: 0,
    reference: { low: 40, high: 149 },
    conversion: { unit: "mmol/L", perMgDl: 1 / 88.57 },
    aliases: ["triglycerides", "trig", "tg", "trigliceridos", "triglicéridos"],
    explanation: {
      en: "Triglycerides are a type of fat used for energy. Food, alcohol, sugars, activity, and insulin resistance can affect the level.",
      es: "Los triglicéridos son un tipo de grasa usada para energía. La comida, el alcohol, los azúcares, la actividad y la resistencia a la insulina pueden afectar el nivel."
    },
    questions: {
      low: {
        en: [
          "Is low triglycerides a concern here, or is it usually a sign of lower heart risk?",
          "Could nutrition, illness, or thyroid function matter if the level is very low?"
        ],
        es: [
          "¿Los triglicéridos bajos son una preocupación aquí o suelen ser una señal de menor riesgo cardíaco?",
          "¿Podrían importar la nutrición, enfermedad o función tiroidea si el nivel es muy bajo?"
        ]
      },
      high: {
        en: [
          "Could high triglycerides be linked to food patterns, alcohol, glucose control, or not fasting?",
          "Should we discuss repeat testing, activity, food changes, and pancreas or heart risk?"
        ],
        es: [
          "¿Podrían los triglicéridos altos estar relacionados con patrones de comida, alcohol, control de glucosa o no estar en ayunas?",
          "¿Debemos hablar sobre repetir la prueba, actividad, cambios de comida y riesgo para el páncreas o corazón?"
        ]
      }
    }
  }
]);

export const GENERAL_VISIT_QUESTIONS = Object.freeze({
  en: Object.freeze([
    "Which results are most important to talk about today?",
    "Do any results need urgent care, repeat testing, or a new test?",
    "What should I watch for at home, and when should I contact the clinic?"
  ]),
  es: Object.freeze([
    "¿Qué resultados son más importantes para hablar hoy?",
    "¿Algún resultado necesita atención urgente, repetir la prueba o una prueba nueva?",
    "¿Qué debo observar en casa y cuándo debo contactar la clínica?"
  ])
});

export const GLOSSARY = Object.freeze([
  { id: "biomarker", enTerm: "Biomarker", esTerm: "Biomarcador", enDefinition: "A measurable sign in the body, such as a blood value.", esDefinition: "Una señal medible en el cuerpo, como un valor de sangre." },
  { id: "reference-range", enTerm: "Reference range", esTerm: "Rango de referencia", enDefinition: "The usual band of results seen in a reference group. It is not a diagnosis by itself.", esDefinition: "La banda habitual de resultados vista en un grupo de referencia. No es un diagnóstico por sí sola." },
  { id: "panel", enTerm: "Panel", esTerm: "Panel", enDefinition: "A group of lab tests ordered together to look at a body system or pattern.", esDefinition: "Un grupo de pruebas de laboratorio pedidas juntas para observar un sistema del cuerpo o un patrón." },
  { id: "cbc", enTerm: "Complete blood count (CBC)", esTerm: "Hemograma completo (CBC)", enDefinition: "A common panel that counts red cells, white cells, and platelets.", esDefinition: "Un panel común que cuenta glóbulos rojos, glóbulos blancos y plaquetas." },
  { id: "cmp", enTerm: "Comprehensive metabolic panel (CMP)", esTerm: "Panel metabólico completo (CMP)", enDefinition: "A panel that looks at sugar, electrolytes, kidney markers, and liver enzymes.", esDefinition: "Un panel que observa azúcar, electrolitos, marcadores renales y enzimas hepáticas." },
  { id: "lipid-panel", enTerm: "Lipid panel", esTerm: "Panel de lípidos", enDefinition: "A panel that measures cholesterol and triglycerides carried in the blood.", esDefinition: "Un panel que mide colesterol y triglicéridos transportados en la sangre." },
  { id: "red-blood-cells", enTerm: "Red blood cells", esTerm: "Glóbulos rojos", enDefinition: "Cells that carry oxygen around the body.", esDefinition: "Células que transportan oxígeno por el cuerpo." },
  { id: "white-blood-cells", enTerm: "White blood cells", esTerm: "Glóbulos blancos", enDefinition: "Cells that help the body respond to germs and inflammation.", esDefinition: "Células que ayudan al cuerpo a responder a gérmenes e inflamación." },
  { id: "platelets", enTerm: "Platelets", esTerm: "Plaquetas", enDefinition: "Tiny cell pieces that help blood clot and bleeding stop.", esDefinition: "Pequeños fragmentos de células que ayudan a que la sangre coagule y el sangrado se detenga." },
  { id: "hemoglobin", enTerm: "Hemoglobin", esTerm: "Hemoglobina", enDefinition: "The oxygen-carrying protein inside red blood cells.", esDefinition: "La proteína transportadora de oxígeno dentro de los glóbulos rojos." },
  { id: "hematocrit", enTerm: "Hematocrit", esTerm: "Hematocrito", enDefinition: "The share of blood made up of red blood cells.", esDefinition: "La parte de la sangre formada por glóbulos rojos." },
  { id: "anemia", enTerm: "Anemia", esTerm: "Anemia", enDefinition: "A lower than usual amount of healthy oxygen-carrying red blood cells or hemoglobin.", esDefinition: "Una cantidad menor de lo habitual de glóbulos rojos sanos o hemoglobina transportadora de oxígeno." },
  { id: "glucose", enTerm: "Glucose", esTerm: "Glucosa", enDefinition: "The main sugar in blood and a key fuel for the body.", esDefinition: "El azúcar principal en la sangre y un combustible clave para el cuerpo." },
  { id: "fasting", enTerm: "Fasting", esTerm: "En ayunas", enDefinition: "Not eating or drinking most things for a set time before a test, often 8 to 12 hours.", esDefinition: "No comer ni beber la mayoría de las cosas durante un tiempo antes de una prueba, a menudo de 8 a 12 horas." },
  { id: "electrolytes", enTerm: "Electrolytes", esTerm: "Electrolitos", enDefinition: "Minerals such as sodium and potassium that help nerves, muscles, and fluid balance work.", esDefinition: "Minerales como sodio y potasio que ayudan a que funcionen los nervios, músculos y el equilibrio de líquidos." },
  { id: "kidney-function", enTerm: "Kidney function", esTerm: "Función renal", enDefinition: "How well the kidneys filter waste and balance fluid.", esDefinition: "Qué tan bien los riñones filtran desechos y equilibran líquidos." },
  { id: "liver-enzymes", enTerm: "Liver enzymes", esTerm: "Enzimas hepáticas", enDefinition: "Proteins linked with liver cells. Levels can rise when liver cells are irritated or hurt.", esDefinition: "Proteínas relacionadas con las células del hígado. Los niveles pueden subir cuando las células hepáticas están irritadas o lesionadas." },
  { id: "creatinine", enTerm: "Creatinine", esTerm: "Creatinina", enDefinition: "A waste product made by muscles and removed by the kidneys.", esDefinition: "Un producto de desecho creado por los músculos y eliminado por los riñones." },
  { id: "cholesterol", enTerm: "Cholesterol", esTerm: "Colesterol", enDefinition: "A waxy fat-like substance used by the body and carried by particles in blood.", esDefinition: "Una sustancia cerosa parecida a la grasa que usa el cuerpo y transportan partículas en la sangre." },
  { id: "ldl", enTerm: "LDL cholesterol", esTerm: "Colesterol LDL", enDefinition: "Cholesterol carried by LDL particles, which can build up in artery walls.", esDefinition: "Colesterol transportado por partículas LDL, que puede acumularse en las paredes de las arterias." },
  { id: "hdl", enTerm: "HDL cholesterol", esTerm: "Colesterol HDL", enDefinition: "Cholesterol carried by HDL particles, which help move cholesterol away from artery walls.", esDefinition: "Colesterol transportado por partículas HDL, que ayudan a mover el colesterol lejos de las paredes arteriales." },
  { id: "triglycerides", enTerm: "Triglycerides", esTerm: "Triglicéridos", enDefinition: "A type of fat the body stores and uses for energy.", esDefinition: "Un tipo de grasa que el cuerpo almacena y usa para energía." },
  { id: "inflammation", enTerm: "Inflammation", esTerm: "Inflamación", enDefinition: "The body's protective response to injury or infection, which can affect lab values.", esDefinition: "La respuesta protectora del cuerpo ante lesión o infección, que puede afectar valores de laboratorio." },
  { id: "unit", enTerm: "Unit", esTerm: "Unidad", enDefinition: "The measurement scale used for a result, such as mg/dL or mmol/L.", esDefinition: "La escala de medición usada para un resultado, como mg/dL o mmol/L." },
  { id: "out-of-range", enTerm: "Out of range", esTerm: "Fuera de rango", enDefinition: "A result above or below the reference band used for comparison.", esDefinition: "Un resultado por encima o por debajo de la banda de referencia usada para comparación." }
]);

export const SAMPLE_PANELS = Object.freeze([
  {
    id: "steady-baseline",
    title: "Steady baseline",
    subtitle: "Mostly in-band adult learning panel",
    description: "A calm first example showing how common CBC, core CMP, and lipid markers look when most values sit inside the educational reference bands.",
    values: Object.freeze({
      wbc: 6.1, rbc: 4.7, hemoglobin: 14.1, hematocrit: 42.0, mcv: 89.0, platelets: 245,
      glucose: 92, calcium: 9.5, sodium: 140, potassium: 4.2, bun: 13, creatinine: 0.9, alt: 24, ast: 22,
      total_cholesterol: 172, ldl_cholesterol: 96, hdl_cholesterol: 58, triglycerides: 88
    })
  },
  {
    id: "small-red-cells",
    title: "Small red cell pattern",
    subtitle: "Low hemoglobin and low MCV learning panel",
    description: "A de-identified pattern often used to practice asking about iron, nutrition, blood loss, and inherited red cell traits.",
    values: Object.freeze({
      wbc: 5.4, rbc: 4.1, hemoglobin: 10.4, hematocrit: 33.0, mcv: 74.0, platelets: 310,
      glucose: 88, calcium: 9.2, sodium: 139, potassium: 4.1, bun: 11, creatinine: 0.7, alt: 21, ast: 20,
      total_cholesterol: 165, ldl_cholesterol: 92, hdl_cholesterol: 55, triglycerides: 94
    })
  },
  {
    id: "kidney-liver-followup",
    title: "Kidney and liver follow-up",
    subtitle: "High kidney and enzyme marker learning panel",
    description: "A de-identified example for practicing careful follow-up questions about hydration, kidney function, medicines, and liver irritation.",
    values: Object.freeze({
      wbc: 7.3, rbc: 4.5, hemoglobin: 13.2, hematocrit: 40.0, mcv: 88.0, platelets: 210,
      glucose: 104, calcium: 8.4, sodium: 138, potassium: 5.4, bun: 38, creatinine: 2.4, alt: 78, ast: 69,
      total_cholesterol: 188, ldl_cholesterol: 105, hdl_cholesterol: 46, triglycerides: 132
    })
  },
  {
    id: "heart-risk-conversation",
    title: "Heart-risk conversation",
    subtitle: "Lipid and glucose learning panel",
    description: "A de-identified example that helps families practice whole-context questions about LDL, HDL, triglycerides, glucose, food, movement, and family history.",
    values: Object.freeze({
      wbc: 7.9, rbc: 5.0, hemoglobin: 15.0, hematocrit: 45.0, mcv: 90.0, platelets: 280,
      glucose: 126, calcium: 9.4, sodium: 141, potassium: 4.6, bun: 18, creatinine: 1.0, alt: 42, ast: 38,
      total_cholesterol: 246, ldl_cholesterol: 168, hdl_cholesterol: 38, triglycerides: 285
    })
  }
]);

const biomarkerById = new Map(BIOMARKERS.map((marker) => [marker.id, marker]));
const biomarkerOrder = new Map(BIOMARKERS.map((marker, index) => [marker.id, index]));
const aliasToId = new Map();
const glossaryById = new Map(GLOSSARY.map((term) => [term.id, term]));

export function normalizeMarkerName(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "");
}

for (const marker of BIOMARKERS) {
  aliasToId.set(normalizeMarkerName(marker.id), marker.id);
  aliasToId.set(normalizeMarkerName(marker.displayName), marker.id);
  aliasToId.set(normalizeMarkerName(marker.displayNameEs), marker.id);
  aliasToId.set(normalizeMarkerName(marker.shortName), marker.id);
  for (const alias of marker.aliases) {
    aliasToId.set(normalizeMarkerName(alias), marker.id);
  }
}

const unitEquivalents = new Map([
  ["10*3/µl", "10^3/µl"],
  ["10x3/µl", "10^3/µl"],
  ["x10^3/µl", "10^3/µl"],
  ["x10*3/µl", "10^3/µl"],
  ["k/µl", "10^3/µl"],
  ["thousand/µl", "10^3/µl"],
  ["10**3/µl", "10^3/µl"],
  ["10*6/µl", "10^6/µl"],
  ["10x6/µl", "10^6/µl"],
  ["x10^6/µl", "10^6/µl"],
  ["x10*6/µl", "10^6/µl"],
  ["m/µl", "10^6/µl"],
  ["million/µl", "10^6/µl"],
  ["10**6/µl", "10^6/µl"],
  ["iu/l", "u/l"],
  ["units/l", "u/l"],
  ["percent", "%"],
  ["porcentaje", "%"]
]);

export function normalizeUnit(unit) {
  if (unit === undefined || unit === null || String(unit).trim() === "") {
    return "";
  }
  let normalized = String(unit)
    .trim()
    .toLowerCase()
    .replace(/μ/g, "µ")
    .replace(/×/g, "x")
    .replace(/\s+/g, "");
  normalized = normalized.replace(/ul/g, "µl");
  normalized = normalized.replace(/^x(?=10)/, "");
  return unitEquivalents.get(normalized) ?? normalized;
}

function roundTo(value, places = 6) {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function assertFiniteNumber(value, label = "value") {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) {
    throw new TypeError(`${label} must be a finite number`);
  }
  return numeric;
}

export function getBiomarker(idOrName) {
  const direct = biomarkerById.get(String(idOrName ?? ""));
  if (direct) {
    return direct;
  }
  const aliasId = aliasToId.get(normalizeMarkerName(idOrName));
  const marker = aliasId ? biomarkerById.get(aliasId) : undefined;
  if (!marker) {
    throw new RangeError(`Unknown biomarker: ${String(idOrName)}`);
  }
  return marker;
}

export function hasBiomarker(idOrName) {
  try {
    getBiomarker(idOrName);
    return true;
  } catch {
    return false;
  }
}

export function listBiomarkers(panel) {
  const filtered = panel ? BIOMARKERS.filter((marker) => marker.panel === panel) : BIOMARKERS;
  return filtered.map((marker) => JSON.parse(JSON.stringify(marker)));
}

export function listGlossary() {
  return GLOSSARY.map((term) => ({ ...term }));
}

export function glossaryLookup(idOrTerm) {
  const normalized = normalizeMarkerName(idOrTerm);
  for (const term of GLOSSARY) {
    if (
      term.id === idOrTerm ||
      normalizeMarkerName(term.enTerm) === normalized ||
      normalizeMarkerName(term.esTerm) === normalized
    ) {
      return { ...term };
    }
  }
  throw new RangeError(`Unknown glossary term: ${String(idOrTerm)}`);
}

export function convertUnit(markerId, value, fromUnit, toUnit) {
  const marker = getBiomarker(markerId);
  const numeric = assertFiniteNumber(value);
  const source = normalizeUnit(fromUnit || marker.unit);
  const target = normalizeUnit(toUnit || marker.unit);
  const canonical = normalizeUnit(marker.unit);

  if (!target) {
    throw new TypeError("A target unit is required");
  }
  if (source === target) {
    return roundTo(numeric, 6);
  }
  if (!marker.conversion) {
    throw new RangeError(`${marker.shortName} does not have a mg/dL to mmol/L conversion in this educational engine`);
  }

  const alternate = normalizeUnit(marker.conversion.unit);
  if (source === canonical && target === alternate) {
    return roundTo(numeric * marker.conversion.perMgDl, 6);
  }
  if (source === alternate && target === canonical) {
    return roundTo(numeric / marker.conversion.perMgDl, 6);
  }
  throw new RangeError(`Cannot convert ${marker.shortName} from ${fromUnit} to ${toUnit}`);
}

function toCanonicalValue(marker, value, unit) {
  const numeric = assertFiniteNumber(value);
  if (numeric < 0) {
    throw new RangeError(`${marker.shortName} value must not be negative`);
  }
  const normalized = normalizeUnit(unit || marker.unit);
  const canonical = normalizeUnit(marker.unit);
  if (!normalized || normalized === canonical) {
    return numeric;
  }
  if (marker.conversion && normalized === normalizeUnit(marker.conversion.unit)) {
    return convertUnit(marker.id, numeric, unit, marker.unit);
  }
  throw new RangeError(`Unsupported unit for ${marker.shortName}: ${unit}`);
}

export function classifyValue(markerId, value, unit) {
  const marker = getBiomarker(markerId);
  const canonicalValue = toCanonicalValue(marker, value, unit);
  const { low, high } = marker.reference;
  let status = "normal";
  if (canonicalValue < low) {
    status = "low";
  } else if (canonicalValue > high) {
    status = "high";
  }
  const span = high - low;
  const delta = status === "low" ? canonicalValue - low : status === "high" ? canonicalValue - high : 0;
  return Object.freeze({
    markerId: marker.id,
    value: canonicalValue,
    unit: marker.unit,
    status,
    direction: STATUS_META[status].direction,
    delta: roundTo(delta, 6),
    deltaInSpans: span === 0 ? 0 : roundTo(delta / span, 6),
    reference: Object.freeze({ ...marker.reference })
  });
}

export function rangeGeometry(markerId, value, unit) {
  const marker = getBiomarker(markerId);
  const canonicalValue = toCanonicalValue(marker, value, unit);
  const { low, high } = marker.reference;
  const span = high - low;
  const padding = Math.max(span * 0.65, span || Math.abs(high) * 0.1 || 1);
  const scaleMin = Math.min(low - padding, canonicalValue - span * 0.15);
  const scaleMax = Math.max(high + padding, canonicalValue + span * 0.15);
  const width = scaleMax - scaleMin;
  const pct = (number) => roundTo(((number - scaleMin) / width) * 100, 3);
  return Object.freeze({
    scaleMin: roundTo(scaleMin, 6),
    scaleMax: roundTo(scaleMax, 6),
    low,
    high,
    value: canonicalValue,
    lowPercent: pct(low),
    highPercent: pct(high),
    valuePercent: pct(canonicalValue),
    withinBand: canonicalValue >= low && canonicalValue <= high
  });
}

function isIgnorableLine(line) {
  return /^(\s*[-–—•*]*\s*)?(complete blood count|cbc|comprehensive metabolic panel|cmp|metabolic panel|lipid panel|panel|results?|test results?|test\b|result\b|units?\b|reference\b|reference range\b|patient\b|dob\b|date\b|collected\b|reported\b|fasting\b|specimen\b|laborator|ordered by\b)\b/i.test(line);
}

function extractUnitFromTail(tail, marker) {
  const cleaned = String(tail ?? "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\b(?:reference|ref\.?|normal)\s+(?:range|interval)\b.*$/i, " ")
    .replace(/\b(?:final|preliminary|verified)\b/gi, " ")
    .replace(/^[,;:\s]+/, "")
    .trim();
  if (!cleaned) {
    return "";
  }
  const flagTokens = new Set(["h", "hh", "high", "l", "ll", "low", "a", "abnormal", "flag"]);
  const tokens = cleaned.split(/\s+/).filter(Boolean).map((token) => token.replace(/^[,;]+|[.,;]+$/g, ""));
  const unitTokens = tokens.filter((token) => token && !flagTokens.has(token.toLowerCase()) && !/^-?\d+(?:\.\d+)?(?:-|–|—)\d+(?:\.\d+)?$/.test(token));
  if (!unitTokens.length) {
    return "";
  }
  const acceptable = new Set([normalizeUnit(marker.unit)]);
  if (marker.conversion) {
    acceptable.add(normalizeUnit(marker.conversion.unit));
  }
  for (let index = 0; index < unitTokens.length; index += 1) {
    const token = /^x$/i.test(unitTokens[index]) && unitTokens[index + 1]
      ? `${unitTokens[index]}${unitTokens[index + 1]}`
      : unitTokens[index];
    if (acceptable.has(normalizeUnit(token))) {
      return token;
    }
  }
  const first = unitTokens[0];
  if (/^x$/i.test(first) && unitTokens[1]) {
    return `${first}${unitTokens[1]}`;
  }
  return first;
}

const resultLinePattern = /^([\p{L}\p{M}][\p{L}\p{M}0-9 +\/()%_.·-]*?)\s*(?:\s*[:,=,\t-]\s*|\s+)([<>≤≥=]?)\s*(-?(?:\d+\.\d+|\d+|\.\d+))\s*(.*)$/u;

export function parseLabText(text) {
  const entries = [];
  const warnings = [];
  const seen = new Set();
  let ignoredLines = 0;
  const lines = String(text ?? "").split(/\r?\n/);

  lines.forEach((rawLine, index) => {
    const lineNumber = index + 1;
    const line = rawLine.trim().replace(/^[-–—•*]+\s*/, "").trim();
    if (!line) {
      ignoredLines += 1;
      return;
    }
    if (isIgnorableLine(line)) {
      ignoredLines += 1;
      return;
    }
    const match = line.match(resultLinePattern);
    if (!match) {
      if (/\d/.test(line)) {
        warnings.push({ line: lineNumber, code: "malformed-line", message: `Could not parse line: ${line}` });
      } else {
        ignoredLines += 1;
      }
      return;
    }

    const [, rawName, rawComparator, rawValue, rawTail] = match;
    const markerId = aliasToId.get(normalizeMarkerName(rawName));
    if (!markerId) {
      warnings.push({ line: lineNumber, code: "unknown-marker", message: `Unknown biomarker name: ${rawName.trim()}` });
      return;
    }
    if (seen.has(markerId)) {
      warnings.push({ line: lineNumber, code: "duplicate-marker", message: `Duplicate ${markerId} ignored; the first value was kept` });
      return;
    }

    const marker = biomarkerById.get(markerId);
    const value = Number(rawValue);
    const comparator = rawComparator === "≤" ? "<" : rawComparator === "≥" ? ">" : rawComparator || "";
    const unit = extractUnitFromTail(rawTail, marker) || marker.unit;
    if (!Number.isFinite(value)) {
      warnings.push({ line: lineNumber, code: "invalid-number", message: `Invalid number on line ${lineNumber}` });
      return;
    }
    seen.add(markerId);
    entries.push({
      id: markerId,
      inputName: rawName.trim(),
      value,
      unit,
      comparator,
      line: lineNumber
    });
  });

  return Object.freeze({ entries, warnings, ignoredLines });
}

function normalizeStructuredEntries(input) {
  if (Array.isArray(input)) {
    return input.map((entry) => ({
      id: entry.id ?? entry.name ?? entry.marker,
      inputName: entry.inputName ?? entry.name ?? entry.id ?? entry.marker,
      value: entry.value,
      unit: entry.unit,
      comparator: entry.comparator ?? "",
      line: entry.line ?? 0
    }));
  }
  if (input && typeof input === "object" && input.values && typeof input.values === "object") {
    return Object.entries(input.values).map(([id, value]) => {
      const marker = biomarkerById.get(id);
      return { id, inputName: marker?.displayName ?? id, value, unit: marker?.unit, comparator: "", line: 0 };
    });
  }
  if (input && typeof input === "object" && !Array.isArray(input)) {
    return Object.entries(input)
      .filter(([id]) => aliasToId.has(normalizeMarkerName(id)) || biomarkerById.has(id))
      .map(([id, value]) => {
        const marker = biomarkerById.get(aliasToId.get(normalizeMarkerName(id)) ?? id);
        return { id: marker.id, inputName: marker.displayName, value, unit: marker.unit, comparator: "", line: 0 };
      });
  }
  throw new TypeError("Input must be lab text, an array of entries, or an object of marker values");
}

function statusCounts(entries) {
  return entries.reduce((counts, entry) => {
    counts[entry.status] += 1;
    return counts;
  }, { low: 0, normal: 0, high: 0 });
}

function compareCanonicalOrder(a, b) {
  return biomarkerOrder.get(a.id) - biomarkerOrder.get(b.id);
}

export function analyzeLabInput(input) {
  const parsed = typeof input === "string"
    ? parseLabText(input)
    : { entries: normalizeStructuredEntries(input), warnings: [], ignoredLines: 0 };
  const entries = [];
  const errors = [];

  for (const item of parsed.entries) {
    try {
      const marker = getBiomarker(item.id);
      const canonicalValue = toCanonicalValue(marker, item.value, item.unit);
      const classification = classifyValue(marker.id, canonicalValue, marker.unit);
      const geometry = rangeGeometry(marker.id, canonicalValue, marker.unit);
      entries.push({
        id: marker.id,
        panel: marker.panel,
        displayName: marker.displayName,
        displayNameEs: marker.displayNameEs,
        shortName: marker.shortName,
        inputName: item.inputName ?? marker.displayName,
        originalValue: assertFiniteNumber(item.value),
        originalUnit: item.unit || marker.unit,
        comparator: item.comparator ?? "",
        value: canonicalValue,
        unit: marker.unit,
        reference: { ...marker.reference },
        precision: marker.precision,
        status: classification.status,
        statusLabel: STATUS_META[classification.status].label,
        statusShortLabel: STATUS_META[classification.status].shortLabel,
        statusIcon: STATUS_META[classification.status].icon,
        explanation: { ...marker.explanation },
        geometry,
        line: item.line ?? 0
      });
    } catch (error) {
      errors.push({
        code: "invalid-entry",
        inputName: item.inputName ?? item.id ?? "unknown",
        message: error.message
      });
    }
  }

  const flagged = entries.filter((entry) => entry.status !== "normal").sort(compareCanonicalOrder);
  const analysis = {
    engineVersion: ENGINE_VERSION,
    disclaimer: EDUCATIONAL_DISCLAIMER,
    entries,
    flagged,
    counts: statusCounts(entries),
    warnings: [...parsed.warnings],
    errors,
    ignoredLines: parsed.ignoredLines
  };
  analysis.checklist = generateQuestionChecklist(analysis);
  return analysis;
}

function sourceEntriesFrom(analysisOrEntries) {
  if (Array.isArray(analysisOrEntries)) {
    return analysisOrEntries;
  }
  return analysisOrEntries?.entries ?? [];
}

function uniqueStrings(strings) {
  return [...new Set(strings.filter(Boolean))];
}

export function generateQuestionChecklist(analysisOrEntries, options = {}) {
  const language = options.language === "es" ? "es" : "en";
  const bilingual = Boolean(options.bilingual);
  const entries = sourceEntriesFrom(analysisOrEntries);
  const flagged = entries.filter((entry) => entry.status && entry.status !== "normal").sort(compareCanonicalOrder);
  const languages = bilingual ? ["en", "es"] : [language];
  const generalQuestions = uniqueStrings(languages.flatMap((lang) => GENERAL_VISIT_QUESTIONS[lang]));
  const sections = [];

  for (const panel of PANEL_ORDER) {
    const panelEntries = flagged.filter((entry) => entry.panel === panel);
    if (!panelEntries.length) {
      continue;
    }
    sections.push({
      panel,
      items: panelEntries.map((entry) => {
        const marker = biomarkerById.get(entry.id);
        const direction = entry.status === "low" ? "low" : "high";
        const questions = uniqueStrings(languages.flatMap((lang) => marker.questions[direction][lang]));
        return {
          id: marker.id,
          panel: marker.panel,
          displayName: langDisplayName(marker, language, bilingual),
          shortName: marker.shortName,
          status: entry.status,
          statusLabel: STATUS_META[entry.status].label,
          statusIcon: STATUS_META[entry.status].icon,
          value: entry.value,
          unit: entry.unit,
          reference: { ...marker.reference },
          questions
        };
      })
    });
  }

  return {
    title: language === "es" && !bilingual ? "Lista de preguntas para la visita médica" : "Doctor-Visit Question Checklist",
    language: bilingual ? "bilingual" : language,
    disclaimer: EDUCATIONAL_DISCLAIMER,
    referenceNote: "Reference intervals vary by laboratory. Bring the original report and use its printed ranges.",
    generalQuestions,
    sections,
    flaggedCount: flagged.length
  };
}

function langDisplayName(marker, language, bilingual) {
  if (bilingual) {
    return `${marker.displayName} / ${marker.displayNameEs}`;
  }
  return language === "es" ? marker.displayNameEs : marker.displayName;
}

function formatFixed(value, precision = 2) {
  return Number(value).toFixed(precision).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
}

export function referenceLabel(marker) {
  return `${formatFixed(marker.reference.low, 2)}–${formatFixed(marker.reference.high, 2)} ${marker.unit}`;
}

export function checklistToMarkdown(checklist) {
  const lines = [
    `# ${checklist.title}`,
    "",
    `> ${checklist.disclaimer}`,
    "",
    `_${checklist.referenceNote}_`,
    "",
    "## Before the visit",
    ...checklist.generalQuestions.map((question) => `- [ ] ${question}`),
    ""
  ];
  if (!checklist.sections.length) {
    lines.push("## Flagged markers", "", "No markers were outside the educational reference bands in this input.", "");
  }
  for (const section of checklist.sections) {
    lines.push(`## ${section.panel}`, "");
    for (const item of section.items) {
      lines.push(`### ${item.displayName} (${item.shortName}) — ${item.statusIcon} ${item.status}`);
      lines.push(`Result: ${formatFixed(item.value, 2)} ${item.unit} | Reference: ${formatFixed(item.reference.low, 2)}–${formatFixed(item.reference.high, 2)} ${item.unit}`);
      lines.push("");
      for (const question of item.questions) {
        lines.push(`- [ ] ${question}`);
      }
      lines.push("");
    }
  }
  return lines.join("\n").trimEnd() + "\n";
}

export function checklistToJSON(checklist) {
  return JSON.stringify(checklist, null, 2);
}

export function analysisToJSON(analysis) {
  const payload = {
    engineVersion: analysis.engineVersion,
    disclaimer: analysis.disclaimer,
    counts: analysis.counts,
    warnings: analysis.warnings,
    errors: analysis.errors,
    entries: analysis.entries.map((entry) => ({
      id: entry.id,
      panel: entry.panel,
      displayName: entry.displayName,
      shortName: entry.shortName,
      value: entry.value,
      unit: entry.unit,
      reference: entry.reference,
      status: entry.status,
      explanation: entry.explanation.en
    }))
  };
  return JSON.stringify(payload, null, 2);
}

export function formatSampleAsText(sample) {
  const lines = [];
  for (const panel of PANEL_ORDER) {
    lines.push(panel === "Lipid" ? "Lipid Panel" : panel);
    for (const marker of BIOMARKERS.filter((candidate) => candidate.panel === panel)) {
      if (Object.prototype.hasOwnProperty.call(sample.values, marker.id)) {
        lines.push(`${marker.displayName}: ${sample.values[marker.id]} ${marker.unit}`);
      }
    }
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

export function getSamplePanel(id) {
  const sample = SAMPLE_PANELS.find((candidate) => candidate.id === id);
  if (!sample) {
    throw new RangeError(`Unknown sample panel: ${String(id)}`);
  }
  return JSON.parse(JSON.stringify(sample));
}

export function getExplanation(markerId, language = "en") {
  const marker = getBiomarker(markerId);
  return marker.explanation[language === "es" ? "es" : "en"];
}

const assets={};
const QUESTIONS=[
  {
    "id": 1,
    "type": "QCS",
    "text": "Concernant l’épidémiologie du cancer du poumon en France, quelle proposition est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Le cancer du poumon est le 1er cancer incident chez l’homme."
      },
      {
        "key": "B",
        "text": "Le cancer du poumon est le 2ᵉ cancer incident chez l’homme."
      },
      {
        "key": "C",
        "text": "Le cancer du poumon est le 5ᵉ cancer incident chez la femme."
      },
      {
        "key": "D",
        "text": "Le cancer du poumon touche exclusivement les hommes."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Le cancer du poumon est le 2ᵉ cancer incident chez l’homme."
  },
  {
    "id": 2,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant la mortalité liée au cancer du poumon, laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Le cancer du poumon était responsable de 15 000 décès en 2018."
      },
      {
        "key": "B",
        "text": "L’âge moyen au décès est de 75 ans chez l’homme et la femme."
      },
      {
        "key": "C",
        "text": "Le cancer du poumon est le 1er cancer par mortalité chez l’homme."
      },
      {
        "key": "D",
        "text": "Le cancer du poumon est le 4ᵉ cancer par mortalité chez la femme."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Le cancer du poumon est le 1er cancer par mortalité chez l’homme."
  },
  {
    "id": 3,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant le cancer du poumon, laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Le système TNM permet uniquement de confirmer le diagnostic histologique du cancer pulmonaire."
      },
      {
        "key": "B",
        "text": "La lettre « M » du système TNM correspond à l’atteinte des ganglions lymphatiques."
      },
      {
        "key": "C",
        "text": "Environ 70 % des cancers pulmonaires sont diagnostiqués au stade métastatique."
      },
      {
        "key": "D",
        "text": "Le cancer du poumon est généralement diagnostiqué précocement en raison de symptômes spécifiques."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Environ 70 % des cancers pulmonaires sont diagnostiqués au stade métastatique."
  },
  {
    "id": 4,
    "type": "QCS",
    "text": "Quel examen biologique est indispensable pour établir le diagnostic de leucémie lymphoïde chronique (LLC) devant une lymphocytose chronique ?",
    "options": [
      {
        "key": "A",
        "text": "Un myélogramme"
      },
      {
        "key": "B",
        "text": "Une biopsie ganglionnaire"
      },
      {
        "key": "C",
        "text": "Une biopsie ostéomédullaire"
      },
      {
        "key": "D",
        "text": "Un immunophénotypage sanguin"
      }
    ],
    "correct": [
      "D"
    ],
    "feedback": "Selon le corrigé fourni : D. Un immunophénotypage sanguin"
  },
  {
    "id": 5,
    "type": "QCS",
    "text": "Devant une suspicion de leucémie aiguë, quel examen est indispensable pour confirmer le diagnostic ?",
    "options": [
      {
        "key": "A",
        "text": "Une hémoculture"
      },
      {
        "key": "B",
        "text": "Une numération formule sanguine (NFS)"
      },
      {
        "key": "C",
        "text": "Un myélogramme"
      },
      {
        "key": "D",
        "text": "Une biopsie ganglionnaire"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Un myélogramme"
  },
  {
    "id": 6,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant les facteurs environnementaux de risque du cancer du poumon, laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "L'amiante est une fibre minérale sans risque pour les poumons."
      },
      {
        "key": "B",
        "text": "Le radon est un gaz radioactif naturel qui augmente le risque de cancer du poumon après une exposition prolongée."
      },
      {
        "key": "C",
        "text": "Le risque lié à l'amiante diminue lorsqu'il est associé au tabac."
      },
      {
        "key": "D",
        "text": "Le radon est un gaz artificiel utilisé dans l'industrie du bâtiment."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Le radon est un gaz radioactif naturel qui augmente le risque de cancer du poumon après une exposition prolongée."
  },
  {
    "id": 7,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, laquelle est vraie concernant les cancers de l'enfant et de l'adolescent ?",
    "options": [
      {
        "key": "A",
        "text": "Ils représentent environ 10 % de l'ensemble des cancers."
      },
      {
        "key": "B",
        "text": "Ils représentent environ 0,5 % de l'ensemble des cancers."
      },
      {
        "key": "C",
        "text": "Ils représentent environ 5 % de l'ensemble des cancers."
      },
      {
        "key": "D",
        "text": "Leur incidence diminue chaque année."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Ils représentent environ 0,5 % de l'ensemble des cancers."
  },
  {
    "id": 8,
    "type": "QCS",
    "text": "À propos des cancers pédiatriques en France, quelle proposition est exacte ?",
    "options": [
      {
        "key": "A",
        "text": "On dénombre environ 20 000 nouveaux cas par an."
      },
      {
        "key": "B",
        "text": "Le nombre de cancers pédiatriques augmente fortement chaque année."
      },
      {
        "key": "C",
        "text": "Environ 2 000 nouveaux cas sont diagnostiqués chaque année."
      },
      {
        "key": "D",
        "text": "Les cancers pédiatriques concernent 1 enfant sur 50."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Environ 2 000 nouveaux cas sont diagnostiqués chaque année."
  },
  {
    "id": 9,
    "type": "QCS",
    "text": "Parmi les cancers de l'enfant de moins de 15 ans, lequel est le plus fréquent ?",
    "options": [
      {
        "key": "A",
        "text": "Les lymphomes"
      },
      {
        "key": "B",
        "text": "Les tumeurs cérébrales"
      },
      {
        "key": "C",
        "text": "Les leucémies"
      },
      {
        "key": "D",
        "text": "Les rétinoblastomes"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Les leucémies"
  },
  {
    "id": 10,
    "type": "QCS",
    "text": "Parmi les cancers bronchopulmonaires suivants, lequel est le plus fréquent ?",
    "options": [
      {
        "key": "A",
        "text": "Carcinome épidermoïde"
      },
      {
        "key": "B",
        "text": "Adénocarcinome"
      },
      {
        "key": "C",
        "text": "Carcinome à petites cellules"
      },
      {
        "key": "D",
        "text": "Carcinome sarcomatoïde"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Adénocarcinome"
  },
  {
    "id": 11,
    "type": "QCS",
    "text": "Concernant le néphroblastome (tumeur de Wilms), quelle proposition est exacte ?",
    "options": [
      {
        "key": "A",
        "text": "Il s'agit de la tumeur rénale la plus fréquente chez l'adulte."
      },
      {
        "key": "B",
        "text": "Il survient principalement après l'âge de 15 ans."
      },
      {
        "key": "C",
        "text": "Il s'agit de la tumeur rénale la plus fréquente en pédiatrie."
      },
      {
        "key": "D",
        "text": "Sa survie globale est inférieure à 50 %."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Il s'agit de la tumeur rénale la plus fréquente en pédiatrie."
  },
  {
    "id": 12,
    "type": "QCS",
    "text": "Quelle proposition est exacte concernant le neuroblastome ?",
    "options": [
      {
        "key": "A",
        "text": "Il s'agit de la tumeur rénale la plus fréquente chez l'enfant."
      },
      {
        "key": "B",
        "text": "Il survient principalement chez les adolescents de plus de 15 ans."
      },
      {
        "key": "C",
        "text": "Il est issu des cellules du système nerveux sympathique."
      },
      {
        "key": "D",
        "text": "Il représente plus de 50 % des cancers pédiatriques."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Il est issu des cellules du système nerveux sympathique."
  },
  {
    "id": 13,
    "type": "QCS",
    "text": "Concernant les caractéristiques et les modalités de réalisation d’une coloscopie, quelle(s) proposition(s) est/sont juste(s) ?",
    "options": [
      {
        "key": "A",
        "text": "nécessite une préparation du côlon"
      },
      {
        "key": "B",
        "text": "Est réalisée sous anesthésie locale"
      },
      {
        "key": "C",
        "text": "ne permet pas de retirer les polypes"
      },
      {
        "key": "D",
        "text": "nécessite une hospitalisation de plusieurs jours"
      }
    ],
    "correct": [
      "A"
    ],
    "feedback": "Selon le corrigé fourni : A. nécessite une préparation du côlon"
  },
  {
    "id": 14,
    "type": "QCS",
    "text": "Parmi les syndromes suivants, lequel est associé à un risque très élevé de cancer colorectal héréditaire ?",
    "options": [
      {
        "key": "A",
        "text": "Syndrome de Lynch"
      },
      {
        "key": "B",
        "text": "Diabète de type 2"
      },
      {
        "key": "C",
        "text": "Hypertension artérielle"
      },
      {
        "key": "D",
        "text": "Maladie cœliaque"
      }
    ],
    "correct": [
      "A"
    ],
    "feedback": "Selon le corrigé fourni : A. Syndrome de Lynch"
  },
  {
    "id": 15,
    "type": "QCS",
    "text": "Parmi les facteurs suivants, lequel est reconnu comme un facteur de risque du cancer colorectal",
    "options": [
      {
        "key": "A",
        "text": "Activité physique régulière"
      },
      {
        "key": "B",
        "text": "Consommation de fibres alimentaires"
      },
      {
        "key": "C",
        "text": "Sédentarité"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Sédentarité"
  },
  {
    "id": 16,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant le dépistage organisé du cancer colorectal, laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Il est proposé tous les ans aux personnes de 40 à 74 ans."
      },
      {
        "key": "B",
        "text": "Il repose sur une coloscopie systématique tous les 2 ans."
      },
      {
        "key": "C",
        "text": "Il est proposé tous les 2 ans aux personnes âgées de 50 à 74 ans."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Il est proposé tous les 2 ans aux personnes âgées de 50 à 74 ans."
  },
  {
    "id": 17,
    "type": "QCS",
    "text": "Après résection chirurgicale d’un cancer du côlon droit, une chimiothérapie FOLFOX est prescrite pendant 6 mois. Comment qualifie-t-on cette chimiothérapie ?",
    "options": [
      {
        "key": "A",
        "text": "Néoadjuvante"
      },
      {
        "key": "B",
        "text": "Adjuvante"
      },
      {
        "key": "C",
        "text": "De première ligne métastatique"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Adjuvante"
  },
  {
    "id": 18,
    "type": "QCS",
    "text": "Quel examen permet de confirmer le diagnostic de cancer colorectal ?",
    "options": [
      {
        "key": "A",
        "text": "Une radiographie abdominale"
      },
      {
        "key": "B",
        "text": "Une coloscopie totale avec biopsies"
      },
      {
        "key": "C",
        "text": "Une échographie abdominale seule"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Une coloscopie totale avec biopsies"
  },
  {
    "id": 19,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant les lymphomes, laquelle est juste ?",
    "options": [
      {
        "key": "A",
        "text": "Les lymphomes représentent environ 10 % des hémopathies malignes."
      },
      {
        "key": "B",
        "text": "Les lymphomes représentent environ 25 % des hémopathies malignes."
      },
      {
        "key": "C",
        "text": "Les lymphomes représentent environ 43 % des hémopathies malignes."
      },
      {
        "key": "D",
        "text": "Les lymphomes représentent environ 70 % des hémopathies malignes."
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Les lymphomes représentent environ 43 % des hémopathies malignes."
  },
  {
    "id": 20,
    "type": "QCS",
    "text": "Quel cancer de l'appareil génital féminin est le plus souvent diagnostiqué en France ?",
    "options": [
      {
        "key": "A",
        "text": "Cancer du col de l'utérus"
      },
      {
        "key": "B",
        "text": "Cancer de l'ovaire"
      },
      {
        "key": "C",
        "text": "Cancer du vagin"
      },
      {
        "key": "D",
        "text": "Cancer de l'endomètre"
      }
    ],
    "correct": [
      "D"
    ],
    "feedback": "Selon le corrigé fourni : D. Cancer de l'endomètre"
  },
  {
    "id": 21,
    "type": "QCM",
    "text": "Quels sont les effets secondaires possibles d’un traitement par chimiothérapie haute dose (melphalan) et autogreffe",
    "options": [
      {
        "key": "A",
        "text": "Des nausées"
      },
      {
        "key": "B",
        "text": "De la fièvre"
      },
      {
        "key": "C",
        "text": "Le rejet de greffe"
      },
      {
        "key": "D",
        "text": "Un syndrome hémorragique"
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Corrigé complété : A. Des nausées / B. De la fièvre / D. Un syndrome hémorragique. La chimiothérapie à haute dose peut entraîner des nausées, une fièvre notamment infectieuse et un risque hémorragique. Une autogreffe utilise les propres cellules du patient ; le rejet immunologique d’un donneur n’est pas attendu."
  },
  {
    "id": 22,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Les lymphomes de Hodgkin sont des lymphomes T"
      },
      {
        "key": "B",
        "text": "Certains lymphomes ont des étiologies infectieuses"
      },
      {
        "key": "C",
        "text": "Une anémie chez un patient avec un lymphome peut être due à une infiltration médullaire par le lymphome"
      },
      {
        "key": "D",
        "text": "Les lymphomes sont uniquement localisés au niveau des ganglions"
      }
    ],
    "correct": [
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : B. Certains lymphomes ont des étiologies infectieuses / C. Une anémie chez un patient avec un lymphome peut être due à une infiltration médullaire par le lymphome"
  },
  {
    "id": 23,
    "type": "QCM",
    "text": "Concernant le neuroblastome chez le nourrisson de moins de 18 mois, quelles sont les propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "La tumeur est souvent localisée."
      },
      {
        "key": "B",
        "text": "Le pronostic est généralement favorable."
      },
      {
        "key": "C",
        "text": "La tumeur est habituellement très agressive."
      },
      {
        "key": "D",
        "text": "Une exérèse chirurgicale peut faire partie du traitement."
      },
      {
        "key": "E",
        "text": "Une polychimiothérapie intensive est systématiquement nécessaire."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. La tumeur est souvent localisée. / B. Le pronostic est généralement favorable. / D. Une exérèse chirurgicale peut faire partie du traitement."
  },
  {
    "id": 24,
    "type": "QCM",
    "text": "Concernant le bilan diagnostique du neuroblastome, quelles sont les propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Le dosage des catécholamines urinaires est utile au diagnostic."
      },
      {
        "key": "B",
        "text": "La scintigraphie MIBG permet d'évaluer l'extension métastatique."
      },
      {
        "key": "C",
        "text": "La biopsie tumorale apporte des informations pronostiques."
      },
      {
        "key": "D",
        "text": "Le myélogramme peut faire partie du bilan médullaire."
      },
      {
        "key": "E",
        "text": "Le diagnostic repose uniquement sur une radiographie thoracique."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Le dosage des catécholamines urinaires est utile au diagnostic. / B. La scintigraphie MIBG permet d'évaluer l'extension métastatique. / C. La biopsie tumorale apporte des informations pronostiques. / D. Le myélogramme peut faire partie du bilan médullaire."
  },
  {
    "id": 25,
    "type": "QCM",
    "text": "Concernant le néphroblastome, quelles sont les propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Il touche principalement les enfants entre 1 et 5 ans."
      },
      {
        "key": "B",
        "text": "Une masse abdominale peut révéler la maladie."
      },
      {
        "key": "C",
        "text": "L'hématurie macroscopique peut être un signe clinique."
      },
      {
        "key": "D",
        "text": "Il s'agit d'une tumeur cérébrale pédiatrique."
      },
      {
        "key": "E",
        "text": "L'imagerie participe au diagnostic et au bilan d'extension."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : A. Il touche principalement les enfants entre 1 et 5 ans. / B. Une masse abdominale peut révéler la maladie. / C. L'hématurie macroscopique peut être un signe clinique. / E. L'imagerie participe au diagnostic et au bilan d'extension."
  },
  {
    "id": 26,
    "type": "QCM",
    "text": "Concernant la prise en charge du néphroblastome, quelles sont les propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Une chimiothérapie préopératoire est habituellement réalisée."
      },
      {
        "key": "B",
        "text": "Les objectifs de la chimiothérapie préopératoire incluent la réduction de la masse tumorale."
      },
      {
        "key": "C",
        "text": "La vincristine fait partie des médicaments pouvant être utilisés."
      },
      {
        "key": "D",
        "text": "La radiothérapie n'est jamais indiquée."
      },
      {
        "key": "E",
        "text": "Une néphrectomie peut être réalisée dans le traitement du néphroblastome."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : A. Une chimiothérapie préopératoire est habituellement réalisée. / B. Les objectifs de la chimiothérapie préopératoire incluent la réduction de la masse tumorale. / C. La vincristine fait partie des médicaments pouvant être utilisés. / E. Une néphrectomie peut être réalisée dans le traitement du néphroblastome."
  },
  {
    "id": 27,
    "type": "QCM",
    "text": "Concernant les différents types histologiques de cancer bronchique, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Les cancers bronchiques non à petites cellules (CBNPC) représentent environ 85 % des cancers bronchiques."
      },
      {
        "key": "B",
        "text": "Les cancers bronchiques à petites cellules (CBPC) représentent environ 50 % des cancers bronchiques."
      },
      {
        "key": "C",
        "text": "Les adénocarcinomes représentent environ 45 % des cancers bronchiques."
      },
      {
        "key": "D",
        "text": "Les carcinomes épidermoïdes représentent environ 25 % des cancers bronchiques."
      }
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Les cancers bronchiques non à petites cellules (CBNPC) représentent environ 85 % des cancers bronchiques. / C. Les adénocarcinomes représentent environ 45 % des cancers bronchiques. / D. Les carcinomes épidermoïdes représentent environ 25 % des cancers bronchiques."
  },
  {
    "id": 28,
    "type": "QCM",
    "text": "Concernant les examens réalisés dans le cadre d'un cancer du poumon, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "La biopsie permet de confirmer le diagnostic."
      },
      {
        "key": "B",
        "text": "La bronchoscopie permet de visualiser les bronches et de réaliser des prélèvements."
      },
      {
        "key": "C",
        "text": "Le TEP-scan permet de rechercher une extension du cancer."
      },
      {
        "key": "D",
        "text": "Les EFR permettent de confirmer le diagnostic du cancer."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. La biopsie permet de confirmer le diagnostic. / B. La bronchoscopie permet de visualiser les bronches et de réaliser des prélèvements. / C. Le TEP-scan permet de rechercher une extension du cancer."
  },
  {
    "id": 29,
    "type": "QCM",
    "text": "Concernant l’immunothérapie dans le cancer du poumon, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "L’immunothérapie agit en réactivant les défenses immunitaires du patient contre les cellules cancéreuses."
      },
      {
        "key": "B",
        "text": "Une séance d’immunothérapie peut durer environ 30 minutes."
      },
      {
        "key": "C",
        "text": "Les effets indésirables sont impossibles avec l’immunothérapie."
      },
      {
        "key": "D",
        "text": "Une myocardite ou une pneumopathie interstitielle peuvent survenir comme effets secondaires."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. L’immunothérapie agit en réactivant les défenses immunitaires du patient contre les cellules cancéreuses. / B. Une séance d’immunothérapie peut durer environ 30 minutes. / D. Une myocardite ou une pneumopathie interstitielle peuvent survenir comme effets secondaires."
  },
  {
    "id": 30,
    "type": "QCM",
    "text": "Concernant les leucémies aiguës de l'enfant, quelles sont les deux propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Les leucémies aiguës myéloblastiques (LAM) représentent environ 80 % des leucémies aiguës de l'enfant."
      },
      {
        "key": "B",
        "text": "Les leucémies aiguës lymphoblastiques (LAL) représentent environ 80 % des leucémies aiguës de l'enfant."
      },
      {
        "key": "C",
        "text": "La lignée T représente 85 % des LAL."
      },
      {
        "key": "D",
        "text": "Les leucémies aiguës sont le cancer le plus fréquent chez l'enfant."
      },
      {
        "key": "E",
        "text": "La radiothérapie est le principal facteur prédisposant aux leucémies aiguës de l'enfant."
      }
    ],
    "correct": [
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : B. Les leucémies aiguës lymphoblastiques (LAL) représentent environ 80 % des leucémies aiguës de l'enfant. / D. Les leucémies aiguës sont le cancer le plus fréquent chez l'enfant."
  },
  {
    "id": 31,
    "type": "QCM",
    "text": "Concernant les traitements des leucémies aiguës de l'enfant, quelles sont les deux propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Le traitement de la LAL comprend une phase d'induction suivie de consolidations."
      },
      {
        "key": "B",
        "text": "La durée du traitement d'entretien de la LAL est de 2 à 4 semaines."
      },
      {
        "key": "C",
        "text": "L'immunothérapie fait partie des traitements modernes utilisés en hématologie pédiatrique."
      },
      {
        "key": "D",
        "text": "La chirurgie est le traitement principal des leucémies aiguës."
      },
      {
        "key": "E",
        "text": "La prophylaxie du système nerveux central n'est jamais réalisée."
      }
    ],
    "correct": [
      "A",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. Le traitement de la LAL comprend une phase d'induction suivie de consolidations. / C. L'immunothérapie fait partie des traitements modernes utilisés en hématologie pédiatrique."
  },
  {
    "id": 32,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant les causes des lymphomes, lesquelles sont vraies",
    "options": [
      {
        "key": "A",
        "text": "L'infection par le virus Epstein-Barr (EBV) est associée à certains lymphomes."
      },
      {
        "key": "B",
        "text": "Helicobacter pylori peut être impliqué dans certains lymphomes digestifs."
      },
      {
        "key": "C",
        "text": "Le VIH augmente le risque de développer un lymphome."
      },
      {
        "key": "D",
        "text": "Borrelia burgdorferi est exclusivement responsable de leucémies aiguës."
      },
      {
        "key": "E",
        "text": "Les immunodépressions constituent un facteur favorisant la survenue de lymphomes."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : A. L'infection par le virus Epstein-Barr (EBV) est associée à certains lymphomes. / B. Helicobacter pylori peut être impliqué dans certains lymphomes digestifs. / C. Le VIH augmente le risque de développer un lymphome. / E. Les immunodépressions constituent un facteur favorisant la survenue de lymphomes."
  },
  {
    "id": 33,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant la classification des lymphomes, lesquelles sont vraies",
    "options": [
      {
        "key": "A",
        "text": "Environ 80 % des lymphomes sont d'origine B."
      },
      {
        "key": "B",
        "text": "Environ 20 % des lymphomes sont d'origine T."
      },
      {
        "key": "C",
        "text": "Les lymphomes T sont plus fréquents que les lymphomes B."
      },
      {
        "key": "D",
        "text": "Les lymphomes T sont généralement plus rares mais plus agressifs."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Environ 80 % des lymphomes sont d'origine B. / B. Environ 20 % des lymphomes sont d'origine T. / D. Les lymphomes T sont généralement plus rares mais plus agressifs."
  },
  {
    "id": 34,
    "type": "QCM",
    "text": "Parmi les lymphomes B suivants, lesquels sont considérés comme agressifs ?",
    "options": [
      {
        "key": "A",
        "text": "Lymphome folliculaire"
      },
      {
        "key": "B",
        "text": "Lymphome de Burkitt"
      },
      {
        "key": "C",
        "text": "Lymphome à grandes cellules B"
      },
      {
        "key": "D",
        "text": "Lymphome de la zone marginale"
      },
      {
        "key": "E",
        "text": "Lymphome à cellules du manteau"
      }
    ],
    "correct": [
      "B",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : B. Lymphome de Burkitt / C. Lymphome à grandes cellules B / E. Lymphome à cellules du manteau"
  },
  {
    "id": 35,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant le lymphome hodgkinien, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Il représente environ 15 % des lymphomes."
      },
      {
        "key": "B",
        "text": "Il représente environ 80 % des lymphomes."
      },
      {
        "key": "C",
        "text": "Il présente deux pics d'incidence au cours de la vie."
      },
      {
        "key": "D",
        "text": "Il touche exclusivement les sujets âgés."
      },
      {
        "key": "E",
        "text": "Son pronostic est généralement favorable lorsqu'il est correctement traité."
      }
    ],
    "correct": [
      "A",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : A. Il représente environ 15 % des lymphomes. / C. Il présente deux pics d'incidence au cours de la vie. / E. Son pronostic est généralement favorable lorsqu'il est correctement traité."
  },
  {
    "id": 36,
    "type": "QCM",
    "text": "Un lymphome peut se développer dans différentes parties de l'organisme. Parmi les propositions suivantes, quelles sont les localisations possibles d'une atteinte lymphomateuse ?",
    "options": [
      {
        "key": "A",
        "text": "Les ganglions lymphatiques"
      },
      {
        "key": "B",
        "text": "La rate"
      },
      {
        "key": "C",
        "text": "Le système nerveux central"
      },
      {
        "key": "D",
        "text": "La peau"
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Les ganglions lymphatiques / B. La rate / C. Le système nerveux central / D. La peau"
  },
  {
    "id": 37,
    "type": "QCM",
    "text": "Parmi les manifestations cliniques suivantes, lesquelles peuvent être observées chez un patient atteint d'un lymphome ?",
    "options": [
      {
        "key": "A",
        "text": "Adénopathies"
      },
      {
        "key": "B",
        "text": "Splénomégalie"
      },
      {
        "key": "C",
        "text": "Perte de poids inexpliquée"
      },
      {
        "key": "D",
        "text": "Sueurs nocturnes"
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Adénopathies / B. Splénomégalie / C. Perte de poids inexpliquée / D. Sueurs nocturnes"
  },
  {
    "id": 38,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant le traitement des lymphomes, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "La chirurgie constitue le traitement de référence de tous les lymphomes."
      },
      {
        "key": "B",
        "text": "La radiothérapie peut être utilisée dans certains lymphomes hodgkiniens localisés."
      },
      {
        "key": "C",
        "text": "L'immuno-chimiothérapie est systématique pour les lymphomes agressifs."
      },
      {
        "key": "D",
        "text": "Les lymphomes indolents sont toujours traités dès le diagnostic."
      },
      {
        "key": "E",
        "text": "Le traitement doit être adapté à l'état général du patient."
      }
    ],
    "correct": [
      "B",
      "C",
      "E"
    ],
    "feedback": "Selon le corrigé fourni : B. La radiothérapie peut être utilisée dans certains lymphomes hodgkiniens localisés. / C. L'immuno-chimiothérapie est systématique pour les lymphomes agressifs. / E. Le traitement doit être adapté à l'état général du patient."
  },
  {
    "id": 39,
    "type": "QCM",
    "text": "Quels cancers font actuellement l'objet d'un dépistage organisé au niveau national en France",
    "options": [
      {
        "key": "A",
        "text": "Cancer du col de l'utérus"
      },
      {
        "key": "B",
        "text": "Cancer de la prostate"
      },
      {
        "key": "C",
        "text": "Cancer du sein"
      },
      {
        "key": "D",
        "text": "Cancer colorectal"
      }
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "feedback": "Corrigé rectifié : A. Cancer du col de l'utérus / C. Cancer du sein / D. Cancer colorectal. Les programmes nationaux de dépistage organisé concernés sont ceux du cancer du col de l’utérus, du sein et colorectal. Le dépistage de la prostate ne relève pas de ces programmes."
  },
  {
    "id": 40,
    "type": "QCM",
    "text": "Concernant les traitements du myélome multiple, quelles sont les propositions exactes ?",
    "options": [
      {
        "key": "A",
        "text": "Le melphalan est un agent alkylant qui inhibe l'ADN et entraîne la mort cellulaire."
      },
      {
        "key": "B",
        "text": "L'autogreffe repose sur l'utilisation de cellules souches hématopoïétiques du patient."
      },
      {
        "key": "C",
        "text": "Le bortézomib (Velcade®) est un inhibiteur du protéasome."
      },
      {
        "key": "D",
        "text": "Le lénalidomide (Revlimid®) appartient à la famille des IMiDs.."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Le melphalan est un agent alkylant qui inhibe l'ADN et entraîne la mort cellulaire. / B. L'autogreffe repose sur l'utilisation de cellules souches hématopoïétiques du patient. / C. Le bortézomib (Velcade®) est un inhibiteur du protéasome. / D. Le lénalidomide (Revlimid®) appartient à la famille des IMiDs.."
  }
];
const json=(d,status=200,headers={})=>Response.json(d,{status,headers:{'Cache-Control':'no-store',...headers}});
async function sign(value,secret){let k=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(value)))).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function isAdmin(req,env){let c=req.headers.get('Cookie')?.match(/ue29exam2admin=([^;]+)/)?.[1];if(!c||!env.ADMIN_PASSWORD)return false;let [expiry,sig]=c.split('.');return Number(expiry)>Date.now()&&sig===await sign(expiry,env.ADMIN_PASSWORD)}
async function objects(env,prefix){let all=[],cursor;do{const l=await env.BUCKET.list({prefix,cursor});all.push(...await Promise.all(l.objects.map(o=>readObject(env,o.key))));cursor=l.truncated?l.cursor:undefined}while(cursor);return all.filter(Boolean)}
async function rows(env){const saved=await objects(env,'submissions/'),byId=new Map(saved.map(r=>[r.id,{...r,status:'completed',answered:QUESTIONS.filter(q=>(r.answers[q.id]||[]).length).length}]));for(const a of await objects(env,'attempts/')){if(!byId.has(a.id))byId.set(a.id,makeRow(a,false))}return [...byId.values()].sort((a,b)=>b.created_at.localeCompare(a.created_at))}
const equal=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
export default {async fetch(req,env){try{const path=new URL(req.url).pathname;const handled=await attemptRoutes(req,env,path);if(handled)return handled;if(assets[path])return new Response(assets[path][0],{headers:{'Content-Type':assets[path][1]}});
if(path==='/api/questions')return json(QUESTIONS.map(({id,type,text,options})=>({id,type,text,options})));
if(path==='/api/admin/login'&&req.method==='POST'){let d=await req.json();if(!env.ADMIN_PASSWORD||d.password!==env.ADMIN_PASSWORD)return json({error:'Mot de passe incorrect.'},401);let exp=String(Date.now()+8*3600000);return json({ok:true},200,{'Set-Cookie':`ue29exam2admin=${exp}.${await sign(exp,env.ADMIN_PASSWORD)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`})}
if(path==='/api/admin/logout')return json({ok:true},200,{'Set-Cookie':'ue29exam2admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'});
if(path==='/api/admin/me')return json({admin:await isAdmin(req,env)});
if(path.startsWith('/api/admin/')){if(!await isAdmin(req,env))return json({error:'Accès formateur requis.'},401);if(path.endsWith('/questions'))return json(QUESTIONS);let data=await rows(env);if(path.endsWith('/results'))return json({results:data});if(path.endsWith('/export.csv')||path.endsWith('/export.xlsx'))return exportData(data,path.endsWith('.xlsx'));}
if(path==='/api/submit'&&req.method==='POST'){const d=await req.json(),a=await readObject(env,'attempts/'+d.attempt_token+'.json');if(!a)return json({error:'Tentative invalide'},409);if(a.submitted){const row=await readObject(env,'submissions/'+a.id+'.json');return json(withReview(row))}if(!a.deadline||Date.now()<=a.deadline+5000)a.answers=cleanAnswers(d.answers);return json(await finishAttempt(env,a));}
return json({error:'Page introuvable'},404)}catch(e){return json({error:'Erreur du serveur. Réessayez.'},500)}}};
const xml=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
function zip(files){let chunks=[],central=[],offset=0;const enc=new TextEncoder();const header=(n)=>new DataView(new ArrayBuffer(n));function crc(bytes){let c=0xffffffff;for(let b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}for(let [name,content]of Object.entries(files)){let n=enc.encode(name),b=enc.encode(content),c=crc(b),h=header(30);h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint32(14,c,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,n.length,true);chunks.push(new Uint8Array(h.buffer),n,b);let z=header(46);z.setUint32(0,0x02014b50,true);z.setUint16(4,20,true);z.setUint16(6,20,true);z.setUint32(16,c,true);z.setUint32(20,b.length,true);z.setUint32(24,b.length,true);z.setUint16(28,n.length,true);z.setUint32(42,offset,true);central.push(new Uint8Array(z.buffer),n);offset+=30+n.length+b.length}let size=central.reduce((s,b)=>s+b.length,0),e=header(22);e.setUint32(0,0x06054b50,true);e.setUint16(8,Object.keys(files).length,true);e.setUint16(10,Object.keys(files).length,true);e.setUint32(12,size,true);e.setUint32(16,offset,true);return new Blob([...chunks,...central,e.buffer])}
function exportData(data,xlsx){let matrix=[['ID','Date UTC','Nom','Prénom','Groupe','Score','Total','Note /20','Durée (s)','État','Questions renseignées',...QUESTIONS.map(q=>'Q'+q.id+' réponse'),...QUESTIONS.map(q=>'Q'+q.id+' résultat')],...data.map(r=>[r.id,r.created_at,r.nom,r.prenom,r.groupe,r.score,r.total,r.score20,r.duration_seconds,r.status==='in_progress'?'En cours — note provisoire':'Terminée',r.answered??QUESTIONS.length,...QUESTIONS.map(q=>(r.answers[q.id]||[]).join(', ')),...QUESTIONS.map(q=>Number(equal(r.answers[q.id]||[],q.correct)))])];if(!xlsx)return new Response('\ufeff'+matrix.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(';')).join('\r\n'),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename=resultats_quiz.csv'}});let sheet='<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+matrix.map(r=>'<row>'+r.map(x=>typeof x==='number'?`<c><v>${x}</v></c>`:`<c t="inlineStr"><is><t>${xml(x)}</t></is></c>`).join('')+'</row>').join('')+'</sheetData></worksheet>';let files={'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Résultats" sheetId="1" r:id="rId1"/></sheets></workbook>','xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>','xl/worksheets/sheet1.xml':sheet};return new Response(zip(files),{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Content-Disposition':'attachment; filename=resultats_quiz.xlsx'}})}
const defaultSettings={timed:false,minutes:30,max_attempts:0,allow_resume:true};
async function readObject(env,key){let o=await env.BUCKET.get(key);return o?JSON.parse(await o.text()):null}
async function attemptRoutes(req,env,path){
if(path==='/api/settings'||path==='/api/admin/settings'){if(path.includes('/admin/')&&!await isAdmin(req,env))return json({error:'Accès formateur requis.'},401);if(req.method==='POST'){let s=await req.json();if(typeof s.timed!=='boolean'||typeof s.allow_resume!=='boolean'||!Number.isInteger(s.minutes)||s.minutes<1||s.minutes>240||!Number.isInteger(s.max_attempts)||s.max_attempts<0||s.max_attempts>100)return json({error:'Durée : 1 à 240 minutes. Tentatives : 0 à 100.'},400);await env.BUCKET.put('config/settings.json',JSON.stringify({timed:s.timed,minutes:s.minutes,max_attempts:s.max_attempts,allow_resume:s.allow_resume}));return json({ok:true})}return json(await readObject(env,'config/settings.json')||defaultSettings)}
if(path==='/api/start'&&req.method==='POST'){let d=await req.json(),nom=String(d.nom||'').trim(),prenom=String(d.prenom||'').trim();if(nom.length<2||nom.length>80||prenom.length<2||prenom.length>80)return json({error:'Nom et prénom obligatoires.'},400);const identity=(nom+'|'+prenom).normalize('NFKC').toLocaleLowerCase('fr').replace(/\s+/g,' ');let settings=await readObject(env,'config/settings.json')||defaultSettings;let previous=d.token?await readObject(env,'attempts/'+d.token+'.json'):null;if(previous&&!previous.submitted&&previous.identity===identity&&previous.allow_resume){return json(previous)}let count=0,cursor;do{let l=await env.BUCKET.list({prefix:'attempts/',cursor});for(let o of l.objects){let a=await readObject(env,o.key);if(a.identity===identity)count++}cursor=l.truncated?l.cursor:undefined}while(cursor);let old=(await rows(env)).filter(r=>(r.nom+'|'+r.prenom).normalize('NFKC').toLocaleLowerCase('fr').replace(/\s+/g,' ')===identity);let attemptSubmissionIds=new Set();cursor=undefined;do{let l=await env.BUCKET.list({prefix:'attempts/',cursor});for(let o of l.objects){let a=await readObject(env,o.key);attemptSubmissionIds.add(a.id)}cursor=l.truncated?l.cursor:undefined}while(cursor);count+=old.filter(r=>!attemptSubmissionIds.has(r.id)).length;if(settings.max_attempts&&count>=settings.max_attempts)return json({error:'Nombre maximal de tentatives atteint. Contactez votre formateur.'},403);let now=Date.now(),a={token:crypto.randomUUID(),id:now*1000+crypto.getRandomValues(new Uint16Array(1))[0]%1000,identity,nom,prenom,started_at:now,deadline:settings.timed?now+settings.minutes*60000:null,allow_resume:settings.allow_resume,answers:{},submitted:false};await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return json(a)}
if(path==='/api/progress'&&req.method==='POST'){const d=await req.json(),a=await readObject(env,'attempts/'+d.token+'.json');if(!a)return json({error:'Tentative invalide'},409);if(a.submitted)return json({ok:true,completed:true,result:withReview(await readObject(env,'submissions/'+a.id+'.json'))});if(a.deadline&&Date.now()>a.deadline)return json({ok:true,completed:true,result:await finishAttempt(env,a)});a.answers=cleanAnswers(d.answers);a.confirmed=QUESTIONS.filter(q=>(d.confirmed||[]).includes(q.id)&&(a.answers[q.id]||[]).length>0).map(q=>q.id);a.current=Number.isInteger(d.current)?Math.max(0,Math.min(QUESTIONS.length-1,d.current)):0;a.updated_at=new Date().toISOString();if(a.confirmed.length===QUESTIONS.length)return json({ok:true,completed:true,result:await finishAttempt(env,a)});await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return json({ok:true,completed:false,updated_at:a.updated_at})}

return null}

function cleanAnswers(input){if(!input||typeof input!=='object'||Array.isArray(input)||JSON.stringify(input).length>30000)throw Error('Réponses invalides');const answers={};for(const q of QUESTIONS){const a=input[q.id]||[];if(!Array.isArray(a)||a.some(v=>!q.options.some(o=>o.key===v))||new Set(a).size!==a.length||(q.type==='QCS'&&a.length>1))throw Error('Réponse invalide');answers[q.id]=a}return answers}
function makeRow(a,completed){const answers=a.answers||{},score=QUESTIONS.filter(q=>equal(answers[q.id]||[],q.correct)).length;return {id:a.id,nom:a.nom,prenom:a.prenom,groupe:'',created_at:completed?new Date().toISOString():new Date(a.started_at).toISOString(),updated_at:a.updated_at||new Date(a.started_at).toISOString(),score,total:QUESTIONS.length,score20:Math.round(score*2000/QUESTIONS.length)/100,duration_seconds:Math.max(0,Math.round((Math.min(Date.now(),a.deadline||Date.now())-a.started_at)/1000)),answers,status:completed?'completed':'in_progress',answered:QUESTIONS.filter(q=>(answers[q.id]||[]).length).length}}
function withReview(row){return {...row,review:QUESTIONS.map(q=>({...q,selected:row.answers[q.id]||[],success:equal(row.answers[q.id]||[],q.correct)}))}}
async function finishAttempt(env,a){const existing=await readObject(env,'submissions/'+a.id+'.json');if(existing)return withReview(existing);const row=makeRow(a,true);await env.BUCKET.put('submissions/'+a.id+'.json',JSON.stringify(row));a.submitted=true;await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return withReview(row)}

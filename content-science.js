// Fresh original TEAS 7 + HESI A2 science practice. Topics checked against the official ATI TEAS Version 7
// content outline (Science: Human Anatomy & Physiology 18, Biology 9, Chemistry 8, Scientific Reasoning 9
// scored items - TEAS 7 lists Biology and Chemistry separately, not as Life & Physical Sciences) and
// Elsevier HESI A2 science sections (separate Anatomy and Physiology, Biology, Chemistry; Physics is
// program-dependent). No exam questions or published text copied. Facts at standard textbook level
// (OpenStax Anatomy & Physiology / Biology / Chemistry). Combined TEAS+HESI pool, so HESI's separate
// Biology and Chemistry sections lift those counts above TEAS-only weights; A&P stays the largest block.
const TEAS_CONTENT_SCIENCE = {
  "questions": [
    {
      "id": "ap-01",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Compared with the wrist, the elbow is ______ to the shoulder.",
      "choices": [
        "Distal",
        "Proximal",
        "Superficial",
        "Lateral"
      ],
      "answer": 1,
      "why": "Proximal means closer to the trunk or point of attachment, and the elbow is closer to the shoulder than the wrist is.",
      "wrong": [
        "Distal means farther from the trunk; that describes the wrist relative to the elbow.",
        null,
        "Superficial describes closeness to the body surface, not distance along a limb.",
        "Lateral means away from the midline, which does not compare elbow and wrist along the arm."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-02",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A sagittal plane divides the body into which portions?",
      "choices": [
        "Front and back portions",
        "Right and left portions",
        "Upper and lower portions",
        "Inner and outer portions"
      ],
      "answer": 1,
      "why": "A sagittal plane runs front to back and separates right from left.",
      "wrong": [
        "A frontal (coronal) plane separates anterior from posterior portions.",
        null,
        "A transverse plane separates superior from inferior portions.",
        "No standard body plane is defined as inner versus outer."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-03",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In standard anatomical position, the palms face which direction?",
      "choices": [
        "Backward",
        "Forward",
        "Toward the ceiling",
        "Toward the thighs"
      ],
      "answer": 1,
      "why": "Anatomical position is standing upright, facing forward, arms at the sides with palms facing forward.",
      "wrong": [
        "Palms facing back is not the standard reference posture.",
        null,
        "The arms hang at the sides, so the palms do not face up.",
        "Palms against the thighs would turn the forearms from the reference position."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-04",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "When body temperature rises, sweating and widened skin blood vessels bring it back down. This is an example of what?",
      "choices": [
        "Positive feedback",
        "Active transport",
        "Negative feedback",
        "Acclimatization only"
      ],
      "answer": 2,
      "why": "The response opposes the original change, which is how negative feedback maintains homeostasis.",
      "wrong": [
        "Positive feedback amplifies a change instead of reversing it, as in blood clotting.",
        "Active transport moves substances across a membrane using energy; it is not a whole-body control loop.",
        null,
        "Acclimatization is a longer-term adjustment to an environment, not this immediate corrective loop."
      ],
      "visual": "endocrine"
    },
    {
      "id": "ap-05",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Where does oxygen pass from inhaled air into the blood?",
      "choices": [
        "Alveoli",
        "Trachea",
        "Bronchi",
        "Pleural cavity"
      ],
      "answer": 0,
      "why": "Thin-walled alveoli sit against capillaries, giving a short distance for gas diffusion.",
      "wrong": [
        null,
        "The trachea is a conducting airway with walls too thick for useful gas exchange.",
        "Bronchi carry air toward the lungs but are not the exchange surface.",
        "The pleural cavity is the potential space around a lung, not an air sac."
      ],
      "visual": "lungs"
    },
    {
      "id": "ap-06",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "During a quiet breath in, the diaphragm does what?",
      "choices": [
        "Stays still while ribs fall",
        "Relaxes and domes upward",
        "Contracts and flattens",
        "Contracts and domes upward"
      ],
      "answer": 2,
      "why": "Contraction pulls the diaphragm down, enlarging the chest cavity so air flows in.",
      "wrong": [
        "Falling ribs reduce chest volume, which pushes air out.",
        "Relaxing and doming upward shrinks chest volume during exhalation.",
        null,
        "Contraction flattens the diaphragm downward, not upward."
      ],
      "visual": "lungs"
    },
    {
      "id": "ap-07",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which flap helps keep swallowed food out of the larynx?",
      "choices": [
        "Epiglottis",
        "Vocal fold",
        "Soft palate",
        "Uvula"
      ],
      "answer": 0,
      "why": "The epiglottis folds over the laryngeal opening during swallowing.",
      "wrong": [
        null,
        "Vocal folds produce sound and can close, but the named flap is the epiglottis.",
        "The soft palate rises to block the nasal passage during swallowing.",
        "The uvula helps close off the nasopharynx, not the airway entrance."
      ],
      "visual": "lungs"
    },
    {
      "id": "ap-08",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Most carbon dioxide travels in the blood in which form?",
      "choices": [
        "Dissolved gas only",
        "Bicarbonate ions",
        "Bound to hemoglobin",
        "Carbonic acid crystals"
      ],
      "answer": 1,
      "why": "About 70% of carbon dioxide is converted to bicarbonate for transport in plasma.",
      "wrong": [
        "Only a small share stays simply dissolved in plasma.",
        null,
        "Some carbon dioxide binds hemoglobin, but this is not the largest share.",
        "Carbonic acid forms briefly and dissociates; it does not travel as crystals."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-09",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which vessel carries oxygen-poor blood away from the right ventricle?",
      "choices": [
        "Superior vena cava",
        "Pulmonary artery",
        "Pulmonary vein",
        "Aorta"
      ],
      "answer": 1,
      "why": "Arteries carry blood away from the heart; the pulmonary artery takes oxygen-poor blood to the lungs.",
      "wrong": [
        "This vein returns oxygen-poor blood to the right atrium.",
        null,
        "Pulmonary veins return oxygen-rich blood from the lungs to the left atrium.",
        "The aorta carries oxygen-rich blood from the left ventricle to the body."
      ],
      "visual": "heart"
    },
    {
      "id": "ap-10",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The mitral valve sits between which two chambers?",
      "choices": [
        "Left ventricle and aorta",
        "Left atrium and left ventricle",
        "Right ventricle and pulmonary artery",
        "Right atrium and right ventricle"
      ],
      "answer": 1,
      "why": "The mitral (bicuspid) valve guards the opening from the left atrium into the left ventricle.",
      "wrong": [
        "The aortic valve sits at the exit to the aorta.",
        null,
        "The pulmonary valve sits at that exit.",
        "The tricuspid valve guards that opening."
      ],
      "visual": "heart"
    },
    {
      "id": "ap-11",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which structure normally sets the pace of the heartbeat?",
      "choices": [
        "Sinoatrial node",
        "Bundle of His",
        "Purkinje fibers",
        "Atrioventricular node"
      ],
      "answer": 0,
      "why": "The sinoatrial node in the right atrium depolarizes fastest, so it acts as the natural pacemaker.",
      "wrong": [
        null,
        "This bundle conducts the signal toward the ventricles after the AV node.",
        "Purkinje fibers spread the signal through ventricular muscle last.",
        "The AV node delays the signal so the ventricles can fill; it is not the usual pacemaker."
      ],
      "visual": "heart"
    },
    {
      "id": "ap-12",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Exchange of nutrients and wastes between blood and tissues occurs mainly in which vessels?",
      "choices": [
        "Capillaries",
        "Large veins",
        "Lymphatic trunks",
        "Arteries"
      ],
      "answer": 0,
      "why": "Capillary walls are one cell thick, allowing diffusion between blood and tissue fluid.",
      "wrong": [
        null,
        "Veins return blood to the heart and have walls too thick for main exchange.",
        "Lymphatic trunks drain lymph; they do not carry the blood supply to tissues.",
        "Arteries have thick muscular walls built for pressure, not exchange."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-13",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which protein inside red blood cells binds oxygen?",
      "choices": [
        "Myoglobin",
        "Hemoglobin",
        "Fibrinogen",
        "Albumin"
      ],
      "answer": 1,
      "why": "Hemoglobin contains iron-containing heme groups that bind oxygen reversibly.",
      "wrong": [
        "Myoglobin stores oxygen in muscle cells, not in red blood cells.",
        null,
        "Fibrinogen is a plasma protein converted to fibrin in clotting.",
        "Albumin is a plasma protein that helps hold water in vessels."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-14",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which blood component forms the first plug at a small vessel injury?",
      "choices": [
        "Plasma water",
        "Red blood cells",
        "Neutrophils",
        "Platelets"
      ],
      "answer": 3,
      "why": "Platelets stick to the damaged wall and to each other, forming a platelet plug.",
      "wrong": [
        "Plasma carries cells and proteins; water itself forms no plug.",
        "Red cells carry gases and get trapped in a clot, but they do not form the plug.",
        "Neutrophils engulf microbes as part of immunity.",
        null
      ],
      "visual": "blood"
    },
    {
      "id": "ap-15",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Blood leaving the left ventricle enters which circuit first?",
      "choices": [
        "Systemic circuit",
        "Coronary sinus",
        "Pulmonary circuit",
        "Hepatic portal vein"
      ],
      "answer": 0,
      "why": "The left ventricle pumps into the aorta, which supplies the body in the systemic circuit.",
      "wrong": [
        null,
        "The coronary sinus drains heart muscle veins into the right atrium.",
        "The pulmonary circuit starts at the right ventricle and goes to the lungs.",
        "This vein carries blood from digestive organs to the liver."
      ],
      "visual": "heart"
    },
    {
      "id": "ap-16",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Most digested nutrients are absorbed in which organ?",
      "choices": [
        "Small intestine",
        "Large intestine",
        "Esophagus",
        "Stomach"
      ],
      "answer": 0,
      "why": "Villi and microvilli give the small intestine a huge surface for absorption.",
      "wrong": [
        null,
        "The large intestine mainly reclaims water and salts.",
        "The esophagus only transports food to the stomach.",
        "The stomach mainly churns and begins protein digestion; absorption there is limited."
      ],
      "visual": "digestive"
    },
    {
      "id": "ap-17",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Bile is made by which organ?",
      "choices": [
        "Gallbladder",
        "Spleen",
        "Liver",
        "Pancreas"
      ],
      "answer": 2,
      "why": "Liver cells make bile; the gallbladder only stores and concentrates it.",
      "wrong": [
        "The gallbladder stores bile but does not produce it.",
        "The spleen filters blood and supports immunity.",
        null,
        "The pancreas makes digestive enzymes and bicarbonate, not bile."
      ],
      "visual": "digestive"
    },
    {
      "id": "ap-18",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Hydrochloric acid in the stomach mainly helps by doing what?",
      "choices": [
        "Neutralizing pancreatic enzymes",
        "Activating pepsin and killing many microbes",
        "Absorbing vitamin B12 directly",
        "Emulsifying fats into droplets"
      ],
      "answer": 1,
      "why": "Acid converts pepsinogen to pepsin for protein digestion and destroys many swallowed microbes.",
      "wrong": [
        "Pancreatic bicarbonate neutralizes stomach acid in the small intestine, the reverse direction.",
        null,
        "B12 is absorbed in the ileum with intrinsic factor, not by stomach acid itself.",
        "Bile salts emulsify fat; stomach acid does not."
      ],
      "visual": "digestive"
    },
    {
      "id": "ap-19",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which secretion neutralizes acidic chyme entering the duodenum?",
      "choices": [
        "Bile salts alone",
        "Saliva",
        "Pancreatic bicarbonate",
        "Gastric juice"
      ],
      "answer": 2,
      "why": "The pancreas releases bicarbonate-rich fluid that raises the pH in the duodenum.",
      "wrong": [
        "Bile helps with fat, but bicarbonate from the pancreas does the main neutralizing.",
        "Saliva acts in the mouth and is not delivered to the duodenum.",
        null,
        "Gastric juice is the acid source, so it cannot neutralize chyme."
      ],
      "visual": "digestive"
    },
    {
      "id": "ap-20",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A chief job of the large intestine is to do what?",
      "choices": [
        "Absorb most amino acids",
        "Reabsorb water and salts",
        "Produce bile for fat digestion",
        "Digest proteins with pepsin"
      ],
      "answer": 1,
      "why": "Reclaiming water and electrolytes firms the feces before elimination.",
      "wrong": [
        "Amino acid absorption happens mainly in the small intestine.",
        null,
        "The liver produces bile.",
        "Pepsin works in the stomach, not the large intestine."
      ],
      "visual": "digestive"
    },
    {
      "id": "ap-21",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which part of a neuron carries the signal away from the cell body?",
      "choices": [
        "Nucleus",
        "Dendrite",
        "Myelin sheath",
        "Axon"
      ],
      "answer": 3,
      "why": "The axon conducts the action potential toward the axon terminals.",
      "wrong": [
        "The nucleus holds DNA and directs cell activity.",
        "Dendrites receive signals and carry them toward the cell body.",
        "Myelin insulates many axons but is made by supporting cells and is not the conducting fiber.",
        null
      ],
      "visual": "brain-neuron"
    },
    {
      "id": "ap-22",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "At a typical chemical synapse, the signal crosses the gap by means of what?",
      "choices": [
        "Myelin bridges",
        "Red blood cells",
        "Neurotransmitters",
        "Direct cytoplasm flow"
      ],
      "answer": 2,
      "why": "Vesicles release neurotransmitters that diffuse across the cleft and bind receptors.",
      "wrong": [
        "Myelin insulates axons and does not span the synaptic cleft.",
        "Blood cells do not carry signals across synapses.",
        null,
        "The two cells are separated by a cleft, so cytoplasm does not flow across."
      ],
      "visual": "brain-neuron"
    },
    {
      "id": "ap-23",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which brain region is most involved in balance and coordinating movement?",
      "choices": [
        "Hypothalamus",
        "Cerebellum",
        "Occipital lobe",
        "Medulla"
      ],
      "answer": 1,
      "why": "The cerebellum fine-tunes motor commands and helps maintain posture and balance.",
      "wrong": [
        "The hypothalamus regulates hunger, thirst, temperature, and hormones.",
        null,
        "The occipital lobe is mainly visual processing.",
        "The medulla controls vital reflexes such as breathing and heart rate."
      ],
      "visual": "brain-neuron"
    },
    {
      "id": "ap-24",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A racing heart, wide pupils, and slowed digestion during a scare reflect which division?",
      "choices": [
        "Sympathetic",
        "Somatic sensory",
        "Enteric only",
        "Parasympathetic"
      ],
      "answer": 0,
      "why": "The sympathetic division prepares the body for action, raising heart rate and reducing digestive activity.",
      "wrong": [
        null,
        "Somatic sensory pathways carry touch and position information inward.",
        "The enteric network governs the gut locally and does not explain pupils or heart rate.",
        "The parasympathetic division favors rest and digestion, slowing the heart."
      ],
      "visual": "brain-neuron"
    },
    {
      "id": "ap-25",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In a withdrawal reflex, what is the correct order after a receptor detects a hot surface?",
      "choices": [
        "Sensory neuron, motor neuron, receptor",
        "Integrating center, receptor, motor neuron",
        "Motor neuron, receptor, sensory neuron",
        "Sensory neuron, integrating center, motor neuron"
      ],
      "answer": 3,
      "why": "Sensory input reaches the spinal cord, is integrated, then motor neurons activate muscles.",
      "wrong": [
        "The receptor starts the arc; it is not the final step.",
        "The receptor must detect the stimulus before integration can occur.",
        "The motor neuron acts last, after the receptor and sensory neuron.",
        null
      ],
      "visual": "brain-neuron"
    },
    {
      "id": "ap-26",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The repeating contractile unit of a muscle fiber is the what?",
      "choices": [
        "Sarcomere",
        "Fascicle",
        "Tendon",
        "Motor unit"
      ],
      "answer": 0,
      "why": "Sarcomeres, bounded by Z discs, shorten as filaments slide.",
      "wrong": [
        null,
        "A fascicle is a bundle of whole muscle fibers.",
        "A tendon connects muscle to bone.",
        "A motor unit is one motor neuron plus the fibers it controls."
      ],
      "visual": "muscle"
    },
    {
      "id": "ap-27",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "During contraction, myosin heads pull on which filaments?",
      "choices": [
        "Keratin",
        "Elastin",
        "Actin",
        "Collagen"
      ],
      "answer": 2,
      "why": "Myosin cross-bridges bind actin and pull the thin filaments toward the sarcomere center.",
      "wrong": [
        "Keratin is a protective protein of skin, hair, and nails.",
        "Elastin allows stretch and recoil in tissues such as skin and arteries.",
        null,
        "Collagen gives connective tissue strength and is not the sliding filament."
      ],
      "visual": "muscle"
    },
    {
      "id": "ap-28",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which muscle type is striated and involuntary?",
      "choices": [
        "Skeletal muscle",
        "Cardiac muscle",
        "Smooth muscle",
        "Ligament tissue"
      ],
      "answer": 1,
      "why": "Cardiac muscle shows striations yet contracts without conscious control.",
      "wrong": [
        "Skeletal muscle is striated but normally voluntary.",
        null,
        "Smooth muscle is involuntary but lacks striations.",
        "Ligaments are connective tissue, not muscle."
      ],
      "visual": "muscle"
    },
    {
      "id": "ap-29",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "When the biceps brachii flexes the elbow, the triceps brachii acts as the what?",
      "choices": [
        "Antagonist",
        "Fixator only",
        "Synergist",
        "Prime mover"
      ],
      "answer": 0,
      "why": "The triceps produces the opposite action, extension, so it must relax during flexion.",
      "wrong": [
        null,
        "A fixator stabilizes a joint; the key relationship here is opposition.",
        "A synergist would assist flexion rather than oppose it.",
        "The biceps is the prime mover for this flexion."
      ],
      "visual": "muscle"
    },
    {
      "id": "ap-30",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Peristalsis in the intestinal wall is produced by which muscle?",
      "choices": [
        "Smooth muscle",
        "Skeletal muscle",
        "Diaphragm",
        "Cardiac muscle"
      ],
      "answer": 0,
      "why": "Layers of smooth muscle squeeze in waves to move contents along.",
      "wrong": [
        null,
        "Skeletal muscle moves bones and is not the gut wall muscle.",
        "The diaphragm is a breathing muscle, not part of the intestinal wall.",
        "Cardiac muscle is found only in the heart."
      ],
      "visual": "muscle"
    },
    {
      "id": "ap-31",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which cells build new bone matrix?",
      "choices": [
        "Osteoclasts",
        "Chondrocytes",
        "Osteoblasts",
        "Fibroblasts"
      ],
      "answer": 2,
      "why": "Osteoblasts secrete and mineralize new bone matrix.",
      "wrong": [
        "Osteoclasts break bone down and release minerals.",
        "Chondrocytes maintain cartilage, not bone matrix.",
        null,
        "Fibroblasts make fibers in general connective tissue."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-32",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The femur belongs to which division of the skeleton?",
      "choices": [
        "Axial skeleton",
        "Cartilaginous skeleton",
        "Visceral skeleton",
        "Appendicular skeleton"
      ],
      "answer": 3,
      "why": "Limb bones and their girdles form the appendicular skeleton.",
      "wrong": [
        "The axial skeleton is the skull, vertebral column, and rib cage.",
        "The adult femur is bone, and this is not a skeleton division.",
        "There is no standard visceral division of the human skeleton.",
        null
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-33",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The shoulder is which type of synovial joint?",
      "choices": [
        "Pivot",
        "Hinge",
        "Ball-and-socket",
        "Saddle"
      ],
      "answer": 2,
      "why": "The round humeral head fits the shallow glenoid socket, allowing movement in many directions.",
      "wrong": [
        "A pivot joint allows rotation around one axis, as in the neck.",
        "A hinge joint such as the elbow mainly flexes and extends.",
        null,
        "A saddle joint is the thumb base, with two saddle-shaped surfaces."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-34",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In adults, red bone marrow mainly does what?",
      "choices": [
        "Stores most body fat",
        "Makes bile pigments",
        "Makes blood cells",
        "Filters lymph fluid"
      ],
      "answer": 2,
      "why": "Red marrow is the site of red cell, white cell, and platelet production.",
      "wrong": [
        "Yellow marrow is the fatty marrow.",
        "Bile is made in the liver.",
        null,
        "Lymph nodes filter lymph."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-35",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "What covers the ends of bones in a synovial joint and reduces friction?",
      "choices": [
        "Tendon sheath",
        "Articular cartilage",
        "Periosteum",
        "Red marrow"
      ],
      "answer": 1,
      "why": "Smooth hyaline articular cartilage cushions bone ends and lets them glide.",
      "wrong": [
        "A tendon sheath surrounds some tendons, not bone ends.",
        null,
        "Periosteum covers bone shafts but not the joint surfaces.",
        "Marrow lies inside bone cavities."
      ],
      "visual": "skeleton"
    },
    {
      "id": "ap-36",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Insulin lowers blood glucose and is released by which cells?",
      "choices": [
        "Adrenal cortex cells",
        "Pancreatic alpha cells",
        "Pancreatic beta cells",
        "Thyroid follicular cells"
      ],
      "answer": 2,
      "why": "Beta cells of the pancreatic islets release insulin when glucose rises.",
      "wrong": [
        "The adrenal cortex makes cortisol and aldosterone.",
        "Alpha cells release glucagon, which raises blood glucose.",
        null,
        "These cells make thyroid hormones."
      ],
      "visual": "endocrine"
    },
    {
      "id": "ap-37",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Thyroid hormones T3 and T4 chiefly regulate what?",
      "choices": [
        "Red cell shape",
        "Milk ejection",
        "Metabolic rate",
        "Blood calcium only"
      ],
      "answer": 2,
      "why": "T3 and T4 set the pace at which cells use energy and produce heat.",
      "wrong": [
        "Red cell shape is not controlled by thyroid hormones.",
        "Oxytocin causes milk ejection.",
        null,
        "Calcitonin and parathyroid hormone handle calcium; T3 and T4 are metabolic."
      ],
      "visual": "endocrine"
    },
    {
      "id": "ap-38",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Growth hormone is released from which gland?",
      "choices": [
        "Pineal gland",
        "Posterior pituitary",
        "Parathyroid gland",
        "Anterior pituitary"
      ],
      "answer": 3,
      "why": "The anterior pituitary secretes growth hormone under hypothalamic control.",
      "wrong": [
        "The pineal gland secretes melatonin.",
        "The posterior pituitary releases ADH and oxytocin made in the hypothalamus.",
        "Parathyroids secrete parathyroid hormone for calcium balance.",
        null
      ],
      "visual": "endocrine"
    },
    {
      "id": "ap-39",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Antidiuretic hormone (ADH) reduces urine output by doing what?",
      "choices": [
        "Increasing water reabsorption in the kidneys",
        "Speeding up the heart rate",
        "Blocking glucose filtration",
        "Opening the urethral sphincter"
      ],
      "answer": 0,
      "why": "ADH makes collecting ducts more permeable to water, so more water returns to the blood.",
      "wrong": [
        null,
        "ADH mainly targets the kidneys, not heart pacemaking.",
        "Glucose is normally filtered then reabsorbed; ADH does not block filtration.",
        "Sphincter control is nervous, and opening it would not reduce urine made."
      ],
      "visual": "kidney"
    },
    {
      "id": "ap-40",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Cortisol, a longer-term stress hormone, comes from which region?",
      "choices": [
        "Adrenal cortex",
        "Pancreatic islets",
        "Thymus",
        "Adrenal medulla"
      ],
      "answer": 0,
      "why": "The outer adrenal cortex makes cortisol; the inner medulla makes epinephrine.",
      "wrong": [
        null,
        "Islets make insulin and glucagon.",
        "The thymus matures T cells and makes thymic hormones.",
        "The medulla releases epinephrine and norepinephrine."
      ],
      "visual": "endocrine"
    },
    {
      "id": "ap-41",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The filtering unit of the kidney is the what?",
      "choices": [
        "Alveolus",
        "Nephron",
        "Glomerulus alone",
        "Villus"
      ],
      "answer": 1,
      "why": "Each nephron filters blood and then adjusts the filtrate into urine.",
      "wrong": [
        "Alveoli are lung air sacs for gas exchange.",
        null,
        "The glomerulus is only the capillary tuft within a nephron.",
        "Villi absorb nutrients in the small intestine."
      ],
      "visual": "kidney"
    },
    {
      "id": "ap-42",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Filtration of blood plasma first occurs across which structure?",
      "choices": [
        "Ureter wall",
        "Loop of Henle",
        "Collecting duct",
        "Glomerular capillaries"
      ],
      "answer": 3,
      "why": "Pressure forces water and small solutes from glomerular capillaries into the capsule.",
      "wrong": [
        "Ureters only carry finished urine to the bladder.",
        "The loop concentrates urine after filtration has happened.",
        "Collecting ducts adjust water late in urine formation.",
        null
      ],
      "visual": "kidney"
    },
    {
      "id": "ap-43",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Urine travels from a kidney to the bladder through which tube?",
      "choices": [
        "Collecting duct",
        "Urethra",
        "Ureter",
        "Renal vein"
      ],
      "answer": 2,
      "why": "Each ureter carries urine from one kidney down to the bladder.",
      "wrong": [
        "Collecting ducts are inside the kidney.",
        "The urethra carries urine from the bladder out of the body.",
        null,
        "The renal vein returns filtered blood to the vena cava."
      ],
      "visual": "kidney"
    },
    {
      "id": "ap-44",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Aldosterone helps raise blood volume mainly by increasing reabsorption of what?",
      "choices": [
        "Sodium",
        "Urea only",
        "Hydrogen peroxide",
        "Glucose"
      ],
      "answer": 0,
      "why": "Aldosterone increases sodium reabsorption, and water follows the sodium.",
      "wrong": [
        null,
        "Urea handling is not the main way aldosterone expands volume.",
        "Hydrogen peroxide is not a kidney transport target.",
        "Glucose reabsorption is normally complete earlier and is not aldosterone-driven."
      ],
      "visual": "kidney"
    },
    {
      "id": "ap-45",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Immune system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Antibodies are produced by cells that develop from which lymphocytes?",
      "choices": [
        "B cells",
        "T cells",
        "Platelets",
        "Red blood cells"
      ],
      "answer": 0,
      "why": "Activated B cells become plasma cells that secrete antibodies.",
      "wrong": [
        null,
        "T cells kill infected cells or coordinate responses but do not secrete antibodies.",
        "Platelets are cell fragments for clotting.",
        "Red cells have no nucleus and make no antibodies."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-46",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Immune system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Intact skin and stomach acid are best described as which defense?",
      "choices": [
        "Cell-mediated memory",
        "Passive immunity",
        "Adaptive immunity",
        "Innate barriers"
      ],
      "answer": 3,
      "why": "They are present from birth and act against many microbes without prior exposure.",
      "wrong": [
        "Memory belongs to adaptive T and B cell responses.",
        "Passive immunity uses ready-made antibodies from another source.",
        "Adaptive immunity is specific and builds memory after exposure.",
        null
      ],
      "visual": "blood"
    },
    {
      "id": "ap-47",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Integumentary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which skin layer contains blood vessels, nerves, and hair follicles?",
      "choices": [
        "Epidermis",
        "Nail plate",
        "Dermis",
        "Stratum corneum"
      ],
      "answer": 2,
      "why": "The dermis is the vascular connective-tissue layer beneath the epidermis.",
      "wrong": [
        "The epidermis has no blood vessels of its own.",
        "The nail plate is hard keratin, not a skin layer with vessels.",
        null,
        "This is the dead, keratin-filled surface of the epidermis."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-48",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Immune system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Lymph nodes mainly serve to do what?",
      "choices": [
        "Filter lymph and house immune cells",
        "Store bile between meals",
        "Pump lymph with valves",
        "Make red blood cells"
      ],
      "answer": 0,
      "why": "Lymph slows through nodes where macrophages and lymphocytes check it for microbes.",
      "wrong": [
        null,
        "The gallbladder stores bile.",
        "Lymph moves by muscle squeezing and valves; nodes do not pump.",
        "Red marrow makes red blood cells in adults."
      ],
      "visual": "blood"
    },
    {
      "id": "ap-49",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Reproductive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Fertilization normally takes place in which structure?",
      "choices": [
        "Ovary",
        "Uterus",
        "Vagina",
        "Uterine (fallopian) tube"
      ],
      "answer": 3,
      "why": "Sperm usually meet the oocyte in the uterine tube before it reaches the uterus.",
      "wrong": [
        "The ovary releases the oocyte; fertilization is not normally there.",
        "The uterus is where implantation occurs, days later.",
        "Sperm are deposited in the vagina but must travel much farther.",
        null
      ],
      "visual": "cell"
    },
    {
      "id": "ap-50",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Reproductive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Sperm production and testosterone production both occur in which organs?",
      "choices": [
        "Testes",
        "Epididymides",
        "Prostate gland",
        "Seminal vesicles"
      ],
      "answer": 0,
      "why": "Seminiferous tubules make sperm and interstitial cells in the testes make testosterone.",
      "wrong": [
        null,
        "The epididymis stores and matures sperm but does not make testosterone.",
        "The prostate adds fluid to semen.",
        "Seminal vesicles contribute semen fluid only."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-01",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which organelle makes most of a cell’s ATP using oxygen?",
      "choices": [
        "Mitochondrion",
        "Golgi apparatus",
        "Nucleolus",
        "Lysosome"
      ],
      "answer": 0,
      "why": "Mitochondria run aerobic respiration and produce most ATP.",
      "wrong": [
        null,
        "The Golgi modifies, sorts, and packages proteins.",
        "The nucleolus builds ribosomal subunits.",
        "Lysosomes digest worn parts and debris."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-02",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Ribosomes are the site of which process?",
      "choices": [
        "Photosynthesis",
        "Protein synthesis",
        "DNA replication",
        "Lipid storage"
      ],
      "answer": 1,
      "why": "Ribosomes read messenger RNA and link amino acids into proteins.",
      "wrong": [
        "Photosynthesis occurs in chloroplasts.",
        null,
        "DNA is copied in the nucleus of eukaryotic cells.",
        "Lipids are stored in droplets, not made into protein at ribosomes."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-03",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A bacterial cell differs from a human cell because the bacterium has no what?",
      "choices": [
        "Membrane-bound nucleus",
        "Ribosomes",
        "DNA",
        "Cell membrane"
      ],
      "answer": 0,
      "why": "Bacteria are prokaryotes, so their DNA is not enclosed in a nucleus.",
      "wrong": [
        null,
        "Bacteria have ribosomes and make their own proteins.",
        "Bacteria carry DNA, usually a single circular chromosome.",
        "All cells, including bacteria, have a cell membrane."
      ],
      "visual": "microscope"
    },
    {
      "id": "biology-04",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In a cell membrane, the phospholipid tails point inward because they are what?",
      "choices": [
        "Made of glucose",
        "Hydrophobic",
        "Charged proteins",
        "Hydrophilic"
      ],
      "answer": 1,
      "why": "Fatty-acid tails avoid water, so they face each other away from watery fluids.",
      "wrong": [
        "Tails are fatty acids; glucose is a sugar.",
        null,
        "Phospholipid tails are nonpolar fatty acids, not proteins.",
        "The phosphate heads are hydrophilic and face the water."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-05",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A red blood cell placed in a strongly hypertonic salt solution will do what?",
      "choices": [
        "Make more hemoglobin",
        "Lose water and shrink",
        "Stay exactly the same",
        "Gain water and burst"
      ],
      "answer": 1,
      "why": "Water leaves by osmosis toward the higher solute concentration outside.",
      "wrong": [
        "Mature red cells cannot make new protein, and osmosis is the issue.",
        null,
        "That is expected in an isotonic solution.",
        "That happens in a hypotonic solution, where water enters."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-06",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which organelle contains enzymes that break down worn-out cell parts?",
      "choices": [
        "Lysosome",
        "Centriole",
        "Chloroplast",
        "Smooth endoplasmic reticulum"
      ],
      "answer": 0,
      "why": "Lysosomes hold digestive enzymes in an acidic interior.",
      "wrong": [
        null,
        "Centrioles help organize the mitotic spindle.",
        "Chloroplasts capture light energy in plant cells.",
        "Smooth ER makes lipids and detoxifies some substances."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-07",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Meiosis differs from mitosis because meiosis produces cells that are what?",
      "choices": [
        "Haploid and genetically varied",
        "Without any DNA",
        "Twice the parent size",
        "Diploid and identical"
      ],
      "answer": 0,
      "why": "Meiosis halves the chromosome number and shuffles genes, making varied gametes.",
      "wrong": [
        null,
        "Gametes carry one full set of chromosomes.",
        "Meiosis makes four smaller cells, not oversized ones.",
        "Mitosis makes diploid daughter cells identical to the parent."
      ],
      "visual": "mitosis"
    },
    {
      "id": "biology-08",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Proteins are chains built from which smaller units?",
      "choices": [
        "Nucleotides",
        "Monosaccharides",
        "Fatty acids only",
        "Amino acids"
      ],
      "answer": 3,
      "why": "Twenty common amino acids link by peptide bonds to form proteins.",
      "wrong": [
        "Nucleotides build DNA and RNA.",
        "Simple sugars build carbohydrates.",
        "Fatty acids are parts of many lipids, not protein chains.",
        null
      ],
      "visual": "cell"
    },
    {
      "id": "biology-09",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Each DNA nucleotide contains a sugar, a phosphate, and a what?",
      "choices": [
        "Cholesterol ring",
        "Glycerol",
        "Nitrogenous base",
        "Amino acid"
      ],
      "answer": 2,
      "why": "The base (A, T, C, or G) carries the sequence information.",
      "wrong": [
        "Cholesterol is a lipid, not a nucleotide part.",
        "Glycerol is part of triglyceride fats.",
        null,
        "Amino acids are protein building blocks."
      ],
      "visual": "dna"
    },
    {
      "id": "biology-10",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Starch and glycogen are both storage forms made of which sugar?",
      "choices": [
        "Fructose",
        "Ribose",
        "Lactose",
        "Glucose"
      ],
      "answer": 3,
      "why": "Plants store glucose as starch and animals store it as glycogen.",
      "wrong": [
        "Fructose is a simple sugar but not the unit of starch or glycogen.",
        "Ribose is the sugar in RNA.",
        "Lactose is milk sugar, a two-sugar molecule.",
        null
      ],
      "visual": "cell"
    },
    {
      "id": "biology-11",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "An enzyme speeds a reaction mainly by doing what?",
      "choices": [
        "Lowering activation energy",
        "Adding more substrate",
        "Becoming part of the product",
        "Raising the temperature"
      ],
      "answer": 0,
      "why": "Enzymes lower the energy barrier without being used up.",
      "wrong": [
        null,
        "Substrate amount is set by the cell, not created by the enzyme.",
        "Enzymes are released unchanged after each reaction.",
        "Enzymes work at body temperature; they do not heat the cell."
      ],
      "visual": "cell"
    },
    {
      "id": "biology-12",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Transcription copies a gene’s DNA sequence into which molecule?",
      "choices": [
        "Messenger RNA",
        "Transfer DNA",
        "A protein directly",
        "A chromosome"
      ],
      "answer": 0,
      "why": "RNA polymerase builds mRNA from a DNA template.",
      "wrong": [
        null,
        "There is no transfer DNA in gene expression.",
        "Protein is built later, during translation at a ribosome.",
        "Chromosomes are packaged DNA, not a transcript."
      ],
      "visual": "dna"
    },
    {
      "id": "biology-13",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "During translation, a codon is a group of how many mRNA bases?",
      "choices": [
        "Two",
        "Four",
        "One",
        "Three"
      ],
      "answer": 3,
      "why": "Each three-base codon specifies one amino acid or a stop signal.",
      "wrong": [
        "Two bases give 16 combinations, still fewer than needed.",
        "The code is read in threes, not fours.",
        "One base could code only four options, far too few.",
        null
      ],
      "visual": "dna"
    },
    {
      "id": "biology-14",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "If one DNA strand reads A-T-C-G, the matching strand reads what?",
      "choices": [
        "T-U-G-C",
        "A-T-C-G",
        "T-A-G-C",
        "U-A-G-C"
      ],
      "answer": 2,
      "why": "A pairs with T and C pairs with G along the two strands.",
      "wrong": [
        "DNA contains thymine rather than uracil, and T pairs with A.",
        "The strands are complementary, not identical copies.",
        null,
        "Uracil replaces thymine in RNA, not in DNA."
      ],
      "visual": "dna"
    },
    {
      "id": "biology-15",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A single base change in a gene can alter a protein because it may change what?",
      "choices": [
        "The cell into a bacterium",
        "The number of chromosomes",
        "One amino acid in the chain",
        "Every gene in the cell"
      ],
      "answer": 2,
      "why": "A changed codon can call for a different amino acid, which can change folding and function.",
      "wrong": [
        "Mutations do not change one species of cell into another.",
        "A point mutation does not add or remove chromosomes.",
        null,
        "Only the affected gene sequence is changed."
      ],
      "visual": "dna"
    },
    {
      "id": "biology-16",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Mitosis is most useful to the body for which purpose?",
      "choices": [
        "Digesting food",
        "Making gametes",
        "Growth and repair",
        "Producing ATP"
      ],
      "answer": 2,
      "why": "Mitosis makes identical cells to grow tissues and replace damaged ones.",
      "wrong": [
        "Digestion is enzyme work in the gut, not cell division.",
        "Gametes are made by meiosis.",
        null,
        "ATP comes from cellular respiration."
      ],
      "visual": "mitosis"
    },
    {
      "id": "biology-17",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Two heterozygous parents (Aa x Aa) have what chance of an aa child for each baby?",
      "choices": [
        "25%",
        "75%",
        "50%",
        "0%"
      ],
      "answer": 0,
      "why": "One of four equally likely combinations is aa.",
      "wrong": [
        null,
        "About 75% show the dominant trait (AA or Aa).",
        "Half the children are expected to be Aa, not aa.",
        "Each parent can pass the recessive a, so aa is possible."
      ],
      "visual": "genetics"
    },
    {
      "id": "biology-18",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "The observable trait of an organism is called its what?",
      "choices": [
        "Allele",
        "Karyotype",
        "Phenotype",
        "Genotype"
      ],
      "answer": 2,
      "why": "Phenotype is what can be seen or measured; genotype is the allele pair.",
      "wrong": [
        "An allele is one version of a gene.",
        "A karyotype is a display of chromosomes.",
        null,
        "Genotype is the genetic makeup, such as Aa."
      ],
      "visual": "genetics"
    },
    {
      "id": "biology-19",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A recessive trait usually appears only when a person has what?",
      "choices": [
        "Three copies of every gene",
        "No alleles for the gene",
        "One dominant allele",
        "Two recessive alleles"
      ],
      "answer": 3,
      "why": "With no dominant allele present, the recessive trait is expressed.",
      "wrong": [
        "That describes a chromosome problem, not normal recessive inheritance.",
        "Everyone carries alleles for the gene on paired chromosomes.",
        "One dominant allele usually masks the recessive one.",
        null
      ],
      "visual": "genetics"
    },
    {
      "id": "biology-20",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Mendel’s law of segregation says that allele pairs do what during gamete formation?",
      "choices": [
        "Blend into a single new allele",
        "Double in every gamete",
        "Separate so each gamete gets one",
        "Move to the same gamete always"
      ],
      "answer": 2,
      "why": "Paired alleles part in meiosis, leaving one allele per gamete.",
      "wrong": [
        "Alleles stay distinct; they do not blend away.",
        "Gametes are haploid, with one allele of each pair.",
        null,
        "That would break the halving of chromosome number."
      ],
      "visual": "genetics"
    },
    {
      "id": "biology-21",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Microorganisms in disease",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Why must a virus enter a living cell to multiply?",
      "choices": [
        "It needs sunlight for photosynthesis",
        "It is too large to divide",
        "It has no genetic material",
        "It lacks its own protein-making machinery"
      ],
      "answer": 3,
      "why": "Viruses borrow the host cell’s ribosomes and energy to build new viruses.",
      "wrong": [
        "Viruses do not photosynthesize.",
        "Viruses are far smaller than cells and do not divide at all.",
        "Viruses carry DNA or RNA; that is their instruction set.",
        null
      ],
      "visual": "microscope"
    },
    {
      "id": "biology-22",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Microorganisms in disease",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Most bacteria reproduce by which process?",
      "choices": [
        "Meiosis",
        "Binary fission",
        "Fertilization",
        "Budding of spores only"
      ],
      "answer": 1,
      "why": "One bacterial cell copies its DNA and splits into two cells.",
      "wrong": [
        "Meiosis makes gametes in eukaryotes; bacteria do not use it.",
        null,
        "Bacteria do not fuse gametes to reproduce.",
        "Some bacteria form survival spores, but routine reproduction is fission."
      ],
      "visual": "microscope"
    },
    {
      "id": "biology-23",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Microorganisms in disease",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Antibiotics do not cure a common cold mainly because colds are caused by what?",
      "choices": [
        "A lack of antibodies only",
        "Resistant red blood cells",
        "Fungi in the blood",
        "Viruses"
      ],
      "answer": 3,
      "why": "Antibiotics target bacterial structures such as cell walls and bacterial ribosomes.",
      "wrong": [
        "The key point is the viral cause, not missing antibodies.",
        "Red cells do not cause colds or resist antibiotics.",
        "Colds are viral upper-airway infections, not blood fungi.",
        null
      ],
      "visual": "microscope"
    },
    {
      "id": "biology-24",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Metabolism",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Photosynthesis stores light energy by building sugar from carbon dioxide and what?",
      "choices": [
        "Oxygen",
        "Glucose",
        "Water",
        "Nitrogen gas"
      ],
      "answer": 2,
      "why": "Plants combine carbon dioxide and water, releasing oxygen.",
      "wrong": [
        "Oxygen is released by photosynthesis, not used as a raw material.",
        "Glucose is the product being built.",
        null,
        "Nitrogen is needed for proteins but is not a photosynthesis input."
      ],
      "visual": "ecology"
    },
    {
      "id": "biology-25",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Metabolism",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Aerobic cellular respiration breaks glucose down fully into carbon dioxide, water, and what?",
      "choices": [
        "Starch",
        "Lactic acid only",
        "Oxygen gas",
        "ATP energy"
      ],
      "answer": 3,
      "why": "Oxygen allows complete breakdown of glucose with a large ATP yield.",
      "wrong": [
        "Starch is storage; respiration breaks sugars down.",
        "Lactic acid builds up when oxygen is scarce, in fermentation.",
        "Respiration uses oxygen rather than releasing it.",
        null
      ],
      "visual": "cell"
    },
    {
      "id": "chemistry-01",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "An element’s atomic number equals its number of what?",
      "choices": [
        "Electrons plus neutrons",
        "Protons",
        "Neutrons",
        "Energy levels"
      ],
      "answer": 1,
      "why": "Proton count defines the element and is its atomic number.",
      "wrong": [
        "That sum is not a standard identifier of an element.",
        null,
        "Neutron count can vary between isotopes of one element.",
        "Energy levels describe electron arrangement, not identity."
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-02",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Carbon-12 and carbon-14 are isotopes because they differ in what?",
      "choices": [
        "Chemical symbol",
        "Proton number",
        "Electron charge",
        "Neutron number"
      ],
      "answer": 3,
      "why": "Both have six protons; carbon-14 has two extra neutrons.",
      "wrong": [
        "Both isotopes use the symbol C.",
        "Changing protons would make a different element.",
        "Electrons always carry the same negative charge.",
        null
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-03",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which subatomic particle carries a negative charge?",
      "choices": [
        "Neutron",
        "Electron",
        "Nucleus as a whole",
        "Proton"
      ],
      "answer": 1,
      "why": "Electrons are negative and occupy regions around the nucleus.",
      "wrong": [
        "Neutrons have no net charge.",
        null,
        "The nucleus is positive because of its protons.",
        "Protons are positively charged."
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-04",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Elements in the same column (group) of the periodic table tend to share what?",
      "choices": [
        "The same atomic mass",
        "Similar valence electrons",
        "The same number of neutrons",
        "Identical melting points"
      ],
      "answer": 1,
      "why": "A shared outer-electron pattern gives group members similar reactivity.",
      "wrong": [
        "Mass increases down a group.",
        null,
        "Neutron counts differ widely within a group.",
        "Properties trend gradually; melting points are not identical."
      ],
      "visual": "periodic"
    },
    {
      "id": "chemistry-05",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Table salt forms when sodium transfers an electron to chlorine. This bond is what?",
      "choices": [
        "Hydrogen",
        "Ionic",
        "Covalent",
        "Metallic"
      ],
      "answer": 1,
      "why": "Electron transfer makes oppositely charged ions that attract each other.",
      "wrong": [
        "Hydrogen bonds are weak attractions between molecules.",
        null,
        "Covalent bonds share electrons rather than transfer them fully.",
        "Metallic bonding holds metal atoms in a sea of electrons."
      ],
      "visual": "bonds"
    },
    {
      "id": "chemistry-06",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In a water molecule, oxygen and hydrogen are held together by sharing electrons in which bond?",
      "choices": [
        "Metallic bond",
        "Ionic bond",
        "Covalent bond",
        "Peptide bond"
      ],
      "answer": 2,
      "why": "Shared electron pairs form covalent bonds within the molecule.",
      "wrong": [
        "Neither hydrogen nor oxygen is a metal.",
        "No full electron transfer or ions form inside water.",
        null,
        "Peptide bonds link amino acids in proteins."
      ],
      "visual": "bonds"
    },
    {
      "id": "chemistry-07",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Ice melting into liquid water is which kind of change?",
      "choices": [
        "Physical change",
        "Nuclear change",
        "Combustion",
        "Chemical change"
      ],
      "answer": 0,
      "why": "The substance is still water; only its state changed.",
      "wrong": [
        null,
        "Nuclei are untouched by melting.",
        "Combustion is burning in oxygen.",
        "No new substance forms when ice melts."
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-08",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Which observation best signals a chemical change?",
      "choices": [
        "Glass breaking into pieces",
        "Sugar dissolving in tea",
        "Iron forming reddish-brown rust",
        "Water boiling into steam"
      ],
      "answer": 2,
      "why": "Rust is a new substance with different properties from iron.",
      "wrong": [
        "The pieces are still glass.",
        "Dissolved sugar is still sugar and can be recovered.",
        null,
        "Steam is still water in gas form."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-09",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Particles in a gas differ from those in a liquid because gas particles do what?",
      "choices": [
        "Lose all their mass",
        "Stop moving entirely",
        "Spread far apart and move freely",
        "Lock into a fixed crystal"
      ],
      "answer": 2,
      "why": "Weak attractions let gas particles fill their container.",
      "wrong": [
        "State changes do not remove mass.",
        "Particles keep moving unless at absolute zero.",
        null,
        "Fixed positions describe most solids."
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-10",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A metal block has a mass of 20 g and a volume of 5 cm³. Its density is what?",
      "choices": [
        "100 g/cm³",
        "25 g/cm³",
        "0.25 g/cm³",
        "4 g/cm³"
      ],
      "answer": 3,
      "why": "Density is mass divided by volume: 20 / 5 = 4 g/cm³.",
      "wrong": [
        "That multiplies mass by volume instead of dividing.",
        "That adds the numbers, which has no meaning here.",
        "That divides volume by mass, the reverse of density.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-11",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Nuclear chemistry",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "A radioactive nucleus decays because it is what?",
      "choices": [
        "Too cold",
        "Chemically burned",
        "Missing all electrons",
        "Unstable"
      ],
      "answer": 3,
      "why": "Unstable nuclei emit particles or energy to reach a more stable state.",
      "wrong": [
        "Ordinary temperature does not drive radioactive decay.",
        "Burning rearranges electrons; decay changes the nucleus.",
        "Decay is a nuclear event, not an electron-shell problem.",
        null
      ],
      "visual": "atom"
    },
    {
      "id": "chemistry-12",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In a chemical equation, substances on the left of the arrow are the what?",
      "choices": [
        "Reactants",
        "Coefficients",
        "Products",
        "Catalysts"
      ],
      "answer": 0,
      "why": "Reactants start the reaction; products appear on the right.",
      "wrong": [
        null,
        "Coefficients are the numbers in front of formulas.",
        "Products are what the reaction makes, on the right.",
        "A catalyst, if shown, usually sits over the arrow."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-13",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Equations are balanced to obey which law?",
      "choices": [
        "Conservation of volume",
        "Gravity",
        "Independent assortment",
        "Conservation of mass"
      ],
      "answer": 3,
      "why": "Atoms are rearranged, not created or destroyed, so mass is conserved.",
      "wrong": [
        "Gas volume can change a great deal during a reaction.",
        "Gravity does not govern atom counts in equations.",
        "That is a genetics law about genes.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-14",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Two substances combining into one product, as in A + B → AB, is which reaction type?",
      "choices": [
        "Decomposition",
        "Single replacement",
        "Neutralization",
        "Synthesis"
      ],
      "answer": 3,
      "why": "Synthesis (combination) builds one product from simpler reactants.",
      "wrong": [
        "Decomposition breaks one substance into several.",
        "There, one element swaps places with another in a compound.",
        "Neutralization is an acid reacting with a base.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-15",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A hand warmer that gets hot as chemicals react is running which kind of reaction?",
      "choices": [
        "Endothermic",
        "Exothermic",
        "Isotonic",
        "Reversible only"
      ],
      "answer": 1,
      "why": "Exothermic reactions release heat to the surroundings.",
      "wrong": [
        "Endothermic reactions absorb heat and feel cool.",
        null,
        "Isotonic describes equal solute concentration, not heat flow.",
        "Reversibility says nothing about whether heat is released."
      ],
      "visual": "energy"
    },
    {
      "id": "chemistry-16",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In 2H₂O, the leading 2 tells you there are how many what?",
      "choices": [
        "Two water molecules",
        "Two hydrogen atoms total",
        "Two oxygen atoms per molecule",
        "Two different elements only"
      ],
      "answer": 0,
      "why": "A coefficient multiplies the whole formula that follows it.",
      "wrong": [
        null,
        "Each molecule has two hydrogens, so there are four in total.",
        "The subscript for oxygen is an unwritten 1.",
        "Water does have two elements, but that is not what the coefficient means."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-17",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Conditions affecting reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Warming a reaction mixture usually speeds it because particles do what?",
      "choices": [
        "Become heavier",
        "Lose their electrons",
        "Stop colliding",
        "Collide more often and harder"
      ],
      "answer": 3,
      "why": "Faster particles collide more frequently and with more energy.",
      "wrong": [
        "Temperature does not change particle mass.",
        "Ordinary warming does not strip electrons away.",
        "Fewer collisions would slow a reaction.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-18",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Conditions affecting reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A catalyst speeds a reaction and is then what?",
      "choices": [
        "Turned into the product",
        "Used up as a reactant",
        "Always a gas",
        "Left unchanged at the end"
      ],
      "answer": 3,
      "why": "Catalysts provide an easier path and are regenerated.",
      "wrong": [
        "Products come from reactants, not the catalyst.",
        "Being consumed would make it a reactant, not a catalyst.",
        "Catalysts can be solids, liquids, or enzymes.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-19",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Conditions affecting reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Powdered antacid fizzes faster than a whole tablet mainly because powder has more what?",
      "choices": [
        "Atomic number",
        "Surface area",
        "Mass per gram",
        "Boiling point"
      ],
      "answer": 1,
      "why": "More exposed surface lets acid reach more particles at once.",
      "wrong": [
        "Particle size does not change the elements present.",
        null,
        "Grinding does not change the mass of the same sample.",
        "Boiling point is not why the fizzing is faster."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-20",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "In salt water, the salt is the what?",
      "choices": [
        "Solvent",
        "Solute",
        "Precipitate",
        "Catalyst"
      ],
      "answer": 1,
      "why": "The solute is the substance dissolved in the solvent, here water.",
      "wrong": [
        "Water is the solvent doing the dissolving.",
        null,
        "A precipitate is an insoluble solid that forms and settles.",
        "Salt is not speeding a reaction unchanged."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-21",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Adding water to a salt solution without adding salt does what to its concentration?",
      "choices": [
        "Lowers it",
        "Leaves it unchanged",
        "Makes it saturated",
        "Raises it"
      ],
      "answer": 0,
      "why": "The same salt spread through more volume is less concentrated.",
      "wrong": [
        null,
        "Volume changed, so amount per volume changed.",
        "Diluting moves a solution away from saturation.",
        "More solvent dilutes rather than concentrates."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-22",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A saturated solution at a given temperature holds what?",
      "choices": [
        "Only gaseous solute",
        "More solvent than possible",
        "The maximum dissolved solute",
        "No solute at all"
      ],
      "answer": 2,
      "why": "No more solute will dissolve at that temperature; extra stays solid.",
      "wrong": [
        "Saturation applies to solids and liquids too.",
        "Saturation is about the solute limit, not excess solvent.",
        null,
        "That would be pure solvent."
      ],
      "visual": "experiment"
    },
    {
      "id": "chemistry-23",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Oil will not dissolve well in water mainly because oil is what?",
      "choices": [
        "Heavier than water",
        "Ionic",
        "Nonpolar",
        "Made of metal atoms"
      ],
      "answer": 2,
      "why": "Water is polar, and polar solvents dissolve polar or ionic substances best.",
      "wrong": [
        "Oil is actually less dense, and density is not the dissolving issue.",
        "Ionic compounds such as salt often dissolve in water.",
        null,
        "Oils are carbon-based molecules."
      ],
      "visual": "bonds"
    },
    {
      "id": "chemistry-24",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Acids and bases",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "advanced",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "A solution at pH 2 has how many times the hydrogen-ion concentration of one at pH 4?",
      "choices": [
        "2 times",
        "Half as much",
        "20 times",
        "100 times"
      ],
      "answer": 3,
      "why": "Each pH unit is a tenfold step, so two units is 10 x 10 = 100.",
      "wrong": [
        "The pH scale is logarithmic, not a simple ratio of the numbers.",
        "Lower pH means more hydrogen ions, not fewer.",
        "Two tenfold steps multiply to 100, not 20.",
        null
      ],
      "visual": "ph-scale"
    },
    {
      "id": "chemistry-25",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Acids and bases",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "q": "Mixing an acid with a base in the right amounts produces water and a what?",
      "choices": [
        "Metal",
        "Salt",
        "Pure oxygen",
        "Stronger acid"
      ],
      "answer": 1,
      "why": "Neutralization forms water plus an ionic salt.",
      "wrong": [
        "No free metal is produced by simple neutralization.",
        null,
        "Neutralization does not release oxygen gas.",
        "The acid is consumed, not strengthened."
      ],
      "visual": "ph-scale"
    },
    {
      "id": "reasoning-01",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Measurements and tools",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "q": "To read liquid volume in a graduated cylinder, you read the scale at which point?",
      "choices": [
        "Highest splash mark",
        "Base of the cylinder",
        "Bottom of the meniscus",
        "Top edge of the liquid"
      ],
      "answer": 2,
      "why": "Eye level with the bottom of the curved surface gives the standard volume reading.",
      "wrong": [
        "Splashes are not part of the measured volume.",
        "The base is zero reference hardware, not the liquid level.",
        null,
        "The raised edges read slightly high."
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-02",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Measurements and tools",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "q": "Which tool and unit pair correctly measures the mass of a powder sample?",
      "choices": [
        "Ruler and kilograms",
        "Thermometer and liters",
        "Graduated cylinder and meters",
        "Balance and grams"
      ],
      "answer": 3,
      "why": "A balance measures mass, commonly reported in grams.",
      "wrong": [
        "Rulers measure length, not mass.",
        "Thermometers measure temperature; liters measure volume.",
        "Cylinders measure volume; meters measure length.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-03",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Measurements and tools",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "A microscope has a 10x eyepiece and a 40x objective. Total magnification is what?",
      "choices": [
        "40x",
        "4,000x",
        "50x",
        "400x"
      ],
      "answer": 3,
      "why": "Total magnification multiplies the two lenses: 10 x 40 = 400.",
      "wrong": [
        "That ignores the eyepiece entirely.",
        "That adds an extra zero to the product.",
        "That adds the magnifications instead of multiplying.",
        null
      ],
      "visual": "microscope"
    },
    {
      "id": "reasoning-04",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Logic and evidence",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "Ice cream sales and drowning deaths both rise in summer. The best conclusion is what?",
      "choices": [
        "Ice cream causes drowning",
        "A third factor, hot weather, may drive both",
        "Drowning causes ice cream sales",
        "The data must be fabricated"
      ],
      "answer": 1,
      "why": "Correlation alone does not prove cause; heat plausibly raises both swimming and ice cream sales.",
      "wrong": [
        "No mechanism or controlled evidence supports that claim.",
        null,
        "The direction is equally unsupported by correlation alone.",
        "A real correlation can exist without direct causation."
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-05",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Logic and evidence",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "Seedlings given 8 hours of light averaged 6 cm; those given 4 hours averaged 3 cm, with water and soil equal. Which conclusion fits?",
      "choices": [
        "Water caused the height difference",
        "Light always doubles plant height",
        "More light was linked to taller seedlings here",
        "Seedlings need no soil to grow"
      ],
      "answer": 2,
      "why": "The only planned difference was light, and the brighter group grew taller in this trial.",
      "wrong": [
        "Water was held equal, so it cannot explain the gap.",
        "One trial at two levels cannot support an always claim.",
        null,
        "Soil was present for both groups and was never tested."
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-06",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Logic and evidence",
      "teasSection": "Science",
      "level": "advanced",
      "exam": [
        "TEAS"
      ],
      "q": "A survey on study habits samples only students already in the library at midnight. Its biggest weakness is what?",
      "choices": [
        "Too many control groups",
        "A hypothesis that is testable",
        "Use of metric units",
        "A biased, unrepresentative sample"
      ],
      "answer": 3,
      "why": "Midnight library users likely study differently from students overall.",
      "wrong": [
        "A survey like this has no experimental control group at all.",
        "Testability is a strength, not a weakness.",
        "Units are not the problem with who was sampled.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-07",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Predicting relationships",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "A graph shows gas volume rising steadily as temperature rises at constant pressure. A further small temperature rise should do what?",
      "choices": [
        "Leave volume exactly fixed",
        "Shrink the volume to zero",
        "Change the gas into a solid",
        "Increase the volume a bit more"
      ],
      "answer": 3,
      "why": "Extending the steady direct trend predicts a slightly larger volume.",
      "wrong": [
        "The graph shows volume changing with temperature.",
        "That reverses the shown trend without reason.",
        "Heating moves matter away from the solid state.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-08",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Predicting relationships",
      "teasSection": "Science",
      "level": "advanced",
      "exam": [
        "TEAS"
      ],
      "q": "Enzyme activity rises with temperature up to 40°C, then falls sharply by 60°C. At 70°C the activity will most likely be what?",
      "choices": [
        "Higher than at 40°C",
        "Unrelated to temperature",
        "Exactly equal to the peak",
        "Very low, as the enzyme denatures"
      ],
      "answer": 3,
      "why": "Heat beyond the optimum unfolds the protein, destroying its active site.",
      "wrong": [
        "The sharp fall shows heat damage, not continued improvement.",
        "The data show a clear temperature relationship.",
        "Denatured enzyme cannot match peak activity.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-09",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Predicting relationships",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "As the dose of a drug rises in a trial, pain scores fall. This is which kind of relationship?",
      "choices": [
        "Inverse relationship",
        "Circular relationship",
        "Direct relationship",
        "No relationship"
      ],
      "answer": 0,
      "why": "One variable rises while the other falls, which is an inverse pattern.",
      "wrong": [
        null,
        "Circular is not the term for opposite movement of two variables.",
        "Direct means both move the same direction.",
        "A consistent pattern is described."
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-10",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Scientific method",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "q": "A student tests whether fertilizer amount changes tomato height. The independent variable is what?",
      "choices": [
        "Height of the tomatoes",
        "Sunlight kept the same",
        "Type of soil kept the same",
        "Amount of fertilizer"
      ],
      "answer": 3,
      "why": "The independent variable is what the experimenter deliberately changes.",
      "wrong": [
        "Height is the measured outcome, the dependent variable.",
        "Equal sunlight is a control, not the tested change.",
        "A factor held constant is a controlled variable.",
        null
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-11",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Scientific method",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "q": "In a fertilizer trial, the group receiving no fertilizer serves as the what?",
      "choices": [
        "Dependent variable",
        "Hypothesis",
        "Control group",
        "Experimental group"
      ],
      "answer": 2,
      "why": "The untreated group gives a baseline for comparison.",
      "wrong": [
        "The dependent variable is a measurement, not a group.",
        "A hypothesis is a testable statement, not a group of plants.",
        null,
        "Experimental groups receive the treatment being tested."
      ],
      "visual": "experiment"
    },
    {
      "id": "reasoning-12",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Scientific method",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "q": "Which statement is a testable hypothesis?",
      "choices": [
        "Gardening feels peaceful to everyone",
        "Plants given fertilizer will grow taller than plants without it",
        "Plants are beautiful in spring",
        "Fertilizer is the best invention ever"
      ],
      "answer": 1,
      "why": "It makes a measurable prediction that an experiment can support or refute.",
      "wrong": [
        "Feelings of everyone cannot be tested as stated.",
        null,
        "Beauty here is a value judgment, not a prediction.",
        "Best ever is an opinion with no measurable test."
      ],
      "visual": "experiment"
    },
    {
      "id": "physics-01",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Motion",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "A runner covers 100 m in 20 s at a steady pace. Her speed is what?",
      "choices": [
        "5 m/s",
        "0.2 m/s",
        "80 m/s",
        "2,000 m/s"
      ],
      "answer": 0,
      "why": "Speed is distance divided by time: 100 / 20 = 5 m/s.",
      "wrong": [
        null,
        "That divides time by distance, the reverse.",
        "That subtracts the numbers, which is not speed.",
        "That multiplies distance by time."
      ],
      "visual": "motion"
    },
    {
      "id": "physics-02",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "What net force accelerates a 2 kg cart at 3 m/s²?",
      "choices": [
        "1.5 N",
        "5 N",
        "6 N",
        "9 N"
      ],
      "answer": 2,
      "why": "Newton’s second law: force = mass x acceleration = 2 x 3 = 6 N.",
      "wrong": [
        "That divides acceleration by mass instead of multiplying.",
        "That adds mass and acceleration.",
        null,
        "That squares the acceleration, which the law does not do."
      ],
      "visual": "motion"
    },
    {
      "id": "physics-03",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "Passengers lurch forward when a bus brakes suddenly because of what?",
      "choices": [
        "Air pressure dropping",
        "Gravity increasing",
        "Friction disappearing",
        "Inertia"
      ],
      "answer": 3,
      "why": "Their bodies tend to keep moving at the old speed until a force slows them.",
      "wrong": [
        "Cabin pressure does not throw passengers forward.",
        "Gravity pulls down and does not surge when brakes are applied.",
        "Friction is what slows the bus; inertia explains the passengers.",
        null
      ],
      "visual": "motion"
    },
    {
      "id": "physics-04",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "A swimmer pushes water backward and moves forward. This best shows which law?",
      "choices": [
        "Action and reaction",
        "Law of reflection",
        "Ohm’s law",
        "Conservation of charge"
      ],
      "answer": 0,
      "why": "The swimmer pushes water one way and the water pushes back equally the other way.",
      "wrong": [
        null,
        "Reflection describes waves bouncing off surfaces.",
        "Ohm’s law relates voltage, current, and resistance.",
        "No electric charge is involved in the push."
      ],
      "visual": "motion"
    },
    {
      "id": "physics-05",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "An astronaut on the Moon has the same mass as on Earth but less what?",
      "choices": [
        "Inertia from mass",
        "Weight",
        "Height in the suit",
        "Number of atoms"
      ],
      "answer": 1,
      "why": "Weight is gravity’s pull, and lunar gravity is weaker; mass is unchanged.",
      "wrong": [
        "Inertia depends on mass, which stayed the same.",
        null,
        "Weaker gravity does not shrink the astronaut.",
        "Travel does not remove atoms from the body."
      ],
      "visual": "motion"
    },
    {
      "id": "physics-06",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Energy",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "A moving bicycle has kinetic energy mainly because it has what?",
      "choices": [
        "Stretched springs",
        "A charged battery",
        "Mass in motion",
        "Height above sea level"
      ],
      "answer": 2,
      "why": "Kinetic energy depends on mass and speed.",
      "wrong": [
        "Stretched springs store elastic potential energy.",
        "A plain bicycle needs no battery to have kinetic energy.",
        null,
        "Height gives gravitational potential energy."
      ],
      "visual": "energy"
    },
    {
      "id": "physics-07",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Energy",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "Lifting a box to a higher shelf increases its what?",
      "choices": [
        "Kinetic energy at rest",
        "Gravitational potential energy",
        "Temperature by law",
        "Mass"
      ],
      "answer": 1,
      "why": "Stored energy from height in a gravity field grows as the box rises.",
      "wrong": [
        "A resting box has no kinetic energy at either height.",
        null,
        "No law says a lifted box must heat up.",
        "Lifting does not add matter to the box."
      ],
      "visual": "energy"
    },
    {
      "id": "physics-08",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Waves",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "A wave has a frequency of 2 Hz and a wavelength of 3 m. Its speed is what?",
      "choices": [
        "9 m/s",
        "1.5 m/s",
        "6 m/s",
        "5 m/s"
      ],
      "answer": 2,
      "why": "Wave speed is frequency x wavelength: 2 x 3 = 6 m/s.",
      "wrong": [
        "That squares the wavelength needlessly.",
        "That divides wavelength by frequency.",
        null,
        "That adds the two values."
      ],
      "visual": "wave"
    },
    {
      "id": "physics-09",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Waves",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "Sound cannot travel through a vacuum because sound needs what?",
      "choices": [
        "Light to carry it",
        "An electric current",
        "A magnetic field",
        "A material medium"
      ],
      "answer": 3,
      "why": "Sound is a vibration passed through matter such as air or water.",
      "wrong": [
        "Sound travels in complete darkness.",
        "Sound moves through air with no current flowing.",
        "Ordinary sound needs no magnetic field.",
        null
      ],
      "visual": "wave"
    },
    {
      "id": "physics-10",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Optics",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "A straw looks bent where it enters water because light does what?",
      "choices": [
        "Turns into sound",
        "Refracts at the surface",
        "Reflects off the straw only",
        "Stops at the surface"
      ],
      "answer": 1,
      "why": "Light changes speed and direction when passing between air and water.",
      "wrong": [
        "Light does not convert to sound at a water surface.",
        null,
        "Reflection lets you see the straw but does not bend its image.",
        "You can see underwater, so light clearly gets through."
      ],
      "visual": "wave"
    },
    {
      "id": "physics-11",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Electricity",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "q": "A resistor of 5 ohms carries 2 A. The voltage across it is what?",
      "choices": [
        "10 V",
        "7 V",
        "25 V",
        "2.5 V"
      ],
      "answer": 0,
      "why": "Ohm’s law: voltage = current x resistance = 2 x 5 = 10 V.",
      "wrong": [
        null,
        "That adds current and resistance.",
        "That squares the resistance.",
        "That divides resistance by current."
      ],
      "visual": "circuit"
    },
    {
      "id": "physics-12",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Heat",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "A metal spoon in hot soup warms at the handle end mainly by what?",
      "choices": [
        "Conduction",
        "Evaporation",
        "Radiation only",
        "Convection"
      ],
      "answer": 0,
      "why": "Heat travels through the solid metal by particle collisions.",
      "wrong": [
        null,
        "Evaporation cools a liquid surface; it does not heat a handle.",
        "Some radiation occurs, but the solid spoon mainly conducts.",
        "Convection moves heat in flowing liquids and gases."
      ],
      "visual": "energy"
    },
    {
      "id": "physics-13",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "q": "Friction between a sliding box and the floor acts in which direction?",
      "choices": [
        "Toward the ceiling",
        "Opposite the sliding",
        "Straight down always",
        "Along the sliding"
      ],
      "answer": 1,
      "why": "Friction resists relative motion, so it points against the slide.",
      "wrong": [
        "The normal force points up, not friction.",
        null,
        "Gravity points down; friction acts along the surface.",
        "A force along the motion would speed the box up."
      ],
      "visual": "motion"
    }
  ],
  "flashcards": [
    {
      "id": "fc-ap-01",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Proximal vs. distal",
      "back": "Proximal = closer to the trunk or attachment. Distal = farther away.",
      "tag": "General orientation",
      "visual": "skeleton"
    },
    {
      "id": "fc-ap-02",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Three body planes",
      "back": "Sagittal: right/left. Frontal: front/back. Transverse: upper/lower.",
      "tag": "General orientation",
      "visual": "skeleton"
    },
    {
      "id": "fc-ap-03",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Path of inhaled air",
      "back": "Nose → pharynx → larynx → trachea → bronchi → bronchioles → alveoli.",
      "tag": "Respiratory system",
      "visual": "lungs"
    },
    {
      "id": "fc-ap-04",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Respiratory system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Why alveoli exchange gas so well",
      "back": "Millions of thin-walled sacs wrapped in capillaries: huge area, tiny diffusion distance.",
      "tag": "Respiratory system",
      "visual": "lungs"
    },
    {
      "id": "fc-ap-05",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Blood flow through the heart",
      "back": "Vena cavae → right atrium → tricuspid → right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium → mitral → left ventricle → aorta.",
      "tag": "Cardiovascular system",
      "visual": "heart"
    },
    {
      "id": "fc-ap-06",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Artery vs. vein",
      "back": "Arteries carry blood away from the heart; veins carry it back. The pulmonary artery is the oxygen-poor exception.",
      "tag": "Cardiovascular system",
      "visual": "heart"
    },
    {
      "id": "fc-ap-07",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Natural pacemaker",
      "back": "The sinoatrial (SA) node in the right atrium fires fastest and sets heart rate.",
      "tag": "Cardiovascular system",
      "visual": "heart"
    },
    {
      "id": "fc-ap-08",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Cardiovascular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Three formed elements of blood",
      "back": "Red cells carry gases, white cells defend, platelets clot.",
      "tag": "Cardiovascular system",
      "visual": "blood"
    },
    {
      "id": "fc-ap-09",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Order of the digestive tract",
      "back": "Mouth → esophagus → stomach → small intestine → large intestine → rectum.",
      "tag": "Digestive system",
      "visual": "digestive"
    },
    {
      "id": "fc-ap-10",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Liver, gallbladder, pancreas",
      "back": "Liver makes bile, gallbladder stores it, pancreas adds enzymes and bicarbonate.",
      "tag": "Digestive system",
      "visual": "digestive"
    },
    {
      "id": "fc-ap-11",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Digestive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Where absorption happens",
      "back": "Small intestine, across villi and microvilli.",
      "tag": "Digestive system",
      "visual": "digestive"
    },
    {
      "id": "fc-ap-12",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Parts of a neuron",
      "back": "Dendrites receive, cell body integrates, axon sends, terminals release neurotransmitter.",
      "tag": "Nervous system",
      "visual": "brain-neuron"
    },
    {
      "id": "fc-ap-13",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Sympathetic vs. parasympathetic",
      "back": "Sympathetic: fight or flight. Parasympathetic: rest and digest.",
      "tag": "Nervous system",
      "visual": "brain-neuron"
    },
    {
      "id": "fc-ap-14",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Nervous system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Cerebellum and medulla",
      "back": "Cerebellum coordinates balance and movement; medulla runs breathing and heart reflexes.",
      "tag": "Nervous system",
      "visual": "brain-neuron"
    },
    {
      "id": "fc-ap-15",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Three muscle types",
      "back": "Skeletal: striated, voluntary. Cardiac: striated, involuntary. Smooth: plain, involuntary.",
      "tag": "Muscular system",
      "visual": "muscle"
    },
    {
      "id": "fc-ap-16",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Muscular system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Sliding filaments",
      "back": "Myosin heads pull actin inward; the sarcomere shortens but filaments keep their length.",
      "tag": "Muscular system",
      "visual": "muscle"
    },
    {
      "id": "fc-ap-17",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Osteoblast vs. osteoclast",
      "back": "Blasts build bone; clasts break it down.",
      "tag": "Skeletal system",
      "visual": "skeleton"
    },
    {
      "id": "fc-ap-18",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Skeletal system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Axial vs. appendicular",
      "back": "Axial: skull, spine, ribs. Appendicular: limbs and girdles.",
      "tag": "Skeletal system",
      "visual": "skeleton"
    },
    {
      "id": "fc-ap-19",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Insulin vs. glucagon",
      "back": "Insulin (beta cells) lowers blood glucose; glucagon (alpha cells) raises it.",
      "tag": "Endocrine system",
      "visual": "endocrine"
    },
    {
      "id": "fc-ap-20",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "ADH and aldosterone",
      "back": "ADH saves water directly; aldosterone saves sodium and water follows.",
      "tag": "Endocrine system",
      "visual": "endocrine"
    },
    {
      "id": "fc-ap-21",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Endocrine system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Pituitary in one line",
      "back": "Anterior makes growth hormone and others; posterior releases ADH and oxytocin.",
      "tag": "Endocrine system",
      "visual": "endocrine"
    },
    {
      "id": "fc-ap-22",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Urine path",
      "back": "Nephron → collecting duct → renal pelvis → ureter → bladder → urethra.",
      "tag": "Urinary system",
      "visual": "kidney"
    },
    {
      "id": "fc-ap-23",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Urinary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Filtration, reabsorption, secretion",
      "back": "Glomerulus filters, tubules reclaim useful items, then add extra wastes.",
      "tag": "Urinary system",
      "visual": "kidney"
    },
    {
      "id": "fc-ap-24",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Immune system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Innate vs. adaptive",
      "back": "Innate is fast and general; adaptive is specific and remembers.",
      "tag": "Immune system",
      "visual": "blood"
    },
    {
      "id": "fc-ap-25",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Immune system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "B cells and T cells",
      "back": "B cells make antibodies; T cells kill infected cells and coordinate.",
      "tag": "Immune system",
      "visual": "blood"
    },
    {
      "id": "fc-ap-26",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Integumentary system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Epidermis vs. dermis",
      "back": "Epidermis: thin, no vessels, protective. Dermis: vessels, nerves, follicles, glands.",
      "tag": "Integumentary system",
      "visual": "blood"
    },
    {
      "id": "fc-ap-27",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "Reproductive system",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Fertilization and implantation",
      "back": "Fertilization usually in the uterine tube; implantation in the uterus.",
      "tag": "Reproductive system",
      "visual": "cell"
    },
    {
      "id": "fc-ap-28",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "topic": "General orientation",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Negative feedback",
      "back": "A change triggers a response that reverses it, keeping homeostasis.",
      "tag": "General orientation",
      "visual": "endocrine"
    },
    {
      "id": "fc-biology-01",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Organelle quick map",
      "back": "Nucleus: DNA. Ribosome: protein. Mitochondrion: ATP. Golgi: packaging. Lysosome: digestion.",
      "tag": "Cell structure and function",
      "visual": "cell"
    },
    {
      "id": "fc-biology-02",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Prokaryote vs. eukaryote",
      "back": "Prokaryotes lack a membrane-bound nucleus and organelles; eukaryotes have both.",
      "tag": "Cell structure and function",
      "visual": "microscope"
    },
    {
      "id": "fc-biology-03",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Hypertonic, hypotonic, isotonic",
      "back": "Hypertonic: cell loses water. Hypotonic: cell gains water. Isotonic: no net change.",
      "tag": "Cell structure and function",
      "visual": "cell"
    },
    {
      "id": "fc-biology-04",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Passive vs. active transport",
      "back": "Passive moves down a gradient free; active uses ATP to go against it.",
      "tag": "Cell structure and function",
      "visual": "cell"
    },
    {
      "id": "fc-biology-05",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Four macromolecules",
      "back": "Carbohydrates (sugars), lipids (fats), proteins (amino acids), nucleic acids (nucleotides).",
      "tag": "Macromolecules",
      "visual": "cell"
    },
    {
      "id": "fc-biology-06",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Macromolecules",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "What enzymes do",
      "back": "Lower activation energy, are specific, and are not used up.",
      "tag": "Macromolecules",
      "visual": "cell"
    },
    {
      "id": "fc-biology-07",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "DNA base pairs",
      "back": "A pairs with T, C pairs with G. In RNA, U replaces T.",
      "tag": "Genetic material and proteins",
      "visual": "dna"
    },
    {
      "id": "fc-biology-08",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Genetic material and proteins",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Transcription then translation",
      "back": "DNA → mRNA in the nucleus; mRNA → protein at a ribosome, three bases per codon.",
      "tag": "Genetic material and proteins",
      "visual": "dna"
    },
    {
      "id": "fc-biology-09",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Cell structure and function",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Mitosis vs. meiosis",
      "back": "Mitosis: two identical diploid cells. Meiosis: four varied haploid gametes.",
      "tag": "Cell structure and function",
      "visual": "mitosis"
    },
    {
      "id": "fc-biology-10",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Aa x Aa odds",
      "back": "25% AA, 50% Aa, 25% aa; about 75% show the dominant trait.",
      "tag": "Mendel’s laws of inheritance",
      "visual": "genetics"
    },
    {
      "id": "fc-biology-11",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Mendel’s laws of inheritance",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Genotype vs. phenotype",
      "back": "Genotype is the allele pair; phenotype is the observable trait.",
      "tag": "Mendel’s laws of inheritance",
      "visual": "genetics"
    },
    {
      "id": "fc-biology-12",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Microorganisms in disease",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Virus vs. bacterium",
      "back": "Bacteria are living cells; viruses need a host cell to multiply. Antibiotics hit bacteria only.",
      "tag": "Microorganisms in disease",
      "visual": "microscope"
    },
    {
      "id": "fc-biology-13",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Metabolism",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Photosynthesis in words",
      "back": "Carbon dioxide + water + light → sugar + oxygen.",
      "tag": "Metabolism",
      "visual": "ecology"
    },
    {
      "id": "fc-biology-14",
      "category": "biology",
      "subcategory": "Biology",
      "topic": "Metabolism",
      "teasSection": "Science",
      "hesiSection": "Biology",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Aerobic respiration in words",
      "back": "Glucose + oxygen → carbon dioxide + water + much ATP.",
      "tag": "Metabolism",
      "visual": "cell"
    },
    {
      "id": "fc-chemistry-01",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Proton, neutron, electron",
      "back": "Proton +, neutron neutral, both in the nucleus; electron −, outside it.",
      "tag": "Atomic structure",
      "visual": "atom"
    },
    {
      "id": "fc-chemistry-02",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Isotope",
      "back": "Same protons, different neutrons, so same element with a different mass.",
      "tag": "Atomic structure",
      "visual": "atom"
    },
    {
      "id": "fc-chemistry-03",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Groups and periods",
      "back": "Columns (groups) share valence patterns; rows are periods.",
      "tag": "Atomic structure",
      "visual": "periodic"
    },
    {
      "id": "fc-chemistry-04",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Atomic structure",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Ionic vs. covalent",
      "back": "Ionic transfers electrons between ions; covalent shares electron pairs.",
      "tag": "Atomic structure",
      "visual": "bonds"
    },
    {
      "id": "fc-chemistry-05",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Physical vs. chemical change",
      "back": "Physical keeps the substance; chemical makes a new one.",
      "tag": "Properties and changes of matter",
      "visual": "atom"
    },
    {
      "id": "fc-chemistry-06",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Solid, liquid, gas",
      "back": "Solid particles vibrate in place, liquid particles slide, gas particles fly apart.",
      "tag": "Properties and changes of matter",
      "visual": "atom"
    },
    {
      "id": "fc-chemistry-07",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties and changes of matter",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Density formula",
      "back": "Density = mass / volume.",
      "tag": "Properties and changes of matter",
      "visual": "experiment"
    },
    {
      "id": "fc-chemistry-08",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Why balance equations",
      "back": "Atoms are conserved: same count of each element on both sides.",
      "tag": "Chemical reactions",
      "visual": "experiment"
    },
    {
      "id": "fc-chemistry-09",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Chemical reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Exothermic vs. endothermic",
      "back": "Exothermic releases heat; endothermic absorbs it.",
      "tag": "Chemical reactions",
      "visual": "energy"
    },
    {
      "id": "fc-chemistry-10",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Conditions affecting reactions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Four ways to speed a reaction",
      "back": "Heat it, concentrate it, increase surface area, add a catalyst.",
      "tag": "Conditions affecting reactions",
      "visual": "experiment"
    },
    {
      "id": "fc-chemistry-11",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Solute and solvent",
      "back": "Solute dissolves; solvent does the dissolving. Water is the usual solvent.",
      "tag": "Properties of solutions",
      "visual": "experiment"
    },
    {
      "id": "fc-chemistry-12",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Properties of solutions",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "intermediate",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Saturated solution",
      "back": "Holds the maximum solute that can dissolve at that temperature.",
      "tag": "Properties of solutions",
      "visual": "experiment"
    },
    {
      "id": "fc-chemistry-13",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Acids and bases",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "The pH scale",
      "back": "Below 7 acidic, 7 neutral, above 7 basic. Each unit is a tenfold step.",
      "tag": "Acids and bases",
      "visual": "ph-scale"
    },
    {
      "id": "fc-chemistry-14",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "topic": "Acids and bases",
      "teasSection": "Science",
      "hesiSection": "Chemistry",
      "level": "basics",
      "exam": [
        "TEAS",
        "HESI"
      ],
      "front": "Neutralization",
      "back": "Acid + base → salt + water.",
      "tag": "Acids and bases",
      "visual": "ph-scale"
    },
    {
      "id": "fc-reasoning-01",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Scientific method",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "front": "Independent vs. dependent variable",
      "back": "You change the independent variable; you measure the dependent one.",
      "tag": "Scientific method",
      "visual": "experiment"
    },
    {
      "id": "fc-reasoning-02",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Scientific method",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "front": "Control group",
      "back": "The untreated baseline everything else is compared with.",
      "tag": "Scientific method",
      "visual": "experiment"
    },
    {
      "id": "fc-reasoning-03",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Logic and evidence",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "front": "Correlation is not causation",
      "back": "Two things moving together may share a hidden third cause.",
      "tag": "Logic and evidence",
      "visual": "experiment"
    },
    {
      "id": "fc-reasoning-04",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Measurements and tools",
      "teasSection": "Science",
      "level": "basics",
      "exam": [
        "TEAS"
      ],
      "front": "Reading a graduated cylinder",
      "back": "Eye level, bottom of the meniscus.",
      "tag": "Measurements and tools",
      "visual": "experiment"
    },
    {
      "id": "fc-reasoning-05",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Measurements and tools",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "front": "Total magnification",
      "back": "Eyepiece power x objective power.",
      "tag": "Measurements and tools",
      "visual": "microscope"
    },
    {
      "id": "fc-reasoning-06",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "topic": "Predicting relationships",
      "teasSection": "Science",
      "level": "intermediate",
      "exam": [
        "TEAS"
      ],
      "front": "Direct vs. inverse",
      "back": "Direct: both rise together. Inverse: one rises as the other falls.",
      "tag": "Predicting relationships",
      "visual": "experiment"
    },
    {
      "id": "fc-physics-01",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Motion",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "front": "Speed formula",
      "back": "Speed = distance / time.",
      "tag": "Motion",
      "visual": "motion"
    },
    {
      "id": "fc-physics-02",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "front": "Newton’s second law",
      "back": "Force = mass x acceleration (F = ma).",
      "tag": "Forces",
      "visual": "motion"
    },
    {
      "id": "fc-physics-03",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "front": "Inertia",
      "back": "Objects keep their state of motion until a net force acts.",
      "tag": "Forces",
      "visual": "motion"
    },
    {
      "id": "fc-physics-04",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Forces",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "front": "Mass vs. weight",
      "back": "Mass is matter and stays put; weight is gravity’s pull and changes.",
      "tag": "Forces",
      "visual": "motion"
    },
    {
      "id": "fc-physics-05",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Energy",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "front": "Kinetic vs. potential",
      "back": "Kinetic is motion; potential is stored, such as by height.",
      "tag": "Energy",
      "visual": "energy"
    },
    {
      "id": "fc-physics-06",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Waves",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "front": "Wave speed",
      "back": "Speed = frequency x wavelength.",
      "tag": "Waves",
      "visual": "wave"
    },
    {
      "id": "fc-physics-07",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Electricity",
      "hesiSection": "Physics",
      "level": "intermediate",
      "exam": [
        "HESI"
      ],
      "front": "Ohm’s law",
      "back": "Voltage = current x resistance (V = IR).",
      "tag": "Electricity",
      "visual": "circuit"
    },
    {
      "id": "fc-physics-08",
      "category": "physics",
      "subcategory": "Physics",
      "topic": "Heat",
      "hesiSection": "Physics",
      "level": "basics",
      "exam": [
        "HESI"
      ],
      "front": "Conduction, convection, radiation",
      "back": "Through solids, by flowing fluids, and by waves through space.",
      "tag": "Heat",
      "visual": "energy"
    }
  ],
  "glossary": [
    {
      "id": "gl-science-01",
      "term": "homeostasis",
      "aliases": [],
      "def": "Keeping internal conditions such as temperature and fluid balance within a healthy range.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-02",
      "term": "negative feedback",
      "aliases": [],
      "def": "A control loop in which the response reverses the change that triggered it.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-03",
      "term": "alveoli",
      "aliases": [
        "alveolus"
      ],
      "def": "Tiny air sacs in the lungs where gases diffuse between air and blood.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-04",
      "term": "diaphragm",
      "aliases": [],
      "def": "The dome-shaped main breathing muscle below the lungs.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-05",
      "term": "sinoatrial node",
      "aliases": [
        "SA node"
      ],
      "def": "Pacemaker tissue in the right atrium that normally sets heart rate.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-06",
      "term": "capillaries",
      "aliases": [
        "capillary"
      ],
      "def": "Smallest blood vessels, with walls thin enough for exchange with tissues.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-07",
      "term": "hemoglobin",
      "aliases": [],
      "def": "Iron-containing protein in red blood cells that carries oxygen.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-08",
      "term": "platelets",
      "aliases": [
        "platelet"
      ],
      "def": "Cell fragments in blood that form the first plug at a vessel injury.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-09",
      "term": "villi",
      "aliases": [
        "villus"
      ],
      "def": "Finger-like folds of the small intestine that greatly increase absorption area.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-10",
      "term": "bile",
      "aliases": [],
      "def": "Liver fluid, stored in the gallbladder, that breaks fat into small droplets.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-11",
      "term": "chyme",
      "aliases": [],
      "def": "The acidic, soupy mixture that leaves the stomach for the small intestine.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-12",
      "term": "neuron",
      "aliases": [],
      "def": "A nerve cell specialized to receive and send electrical signals.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-13",
      "term": "axon",
      "aliases": [],
      "def": "The long fiber that carries a neuron’s signal away from its cell body.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-14",
      "term": "synapse",
      "aliases": [],
      "def": "The junction where one neuron signals the next cell, usually with neurotransmitters.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-15",
      "term": "neurotransmitter",
      "aliases": [
        "neurotransmitters"
      ],
      "def": "A chemical messenger released across a synapse.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-16",
      "term": "sarcomere",
      "aliases": [],
      "def": "The repeating contractile unit of a muscle fiber, between two Z discs.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-17",
      "term": "actin",
      "aliases": [],
      "def": "Thin filament protein that myosin pulls during muscle contraction.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-18",
      "term": "myosin",
      "aliases": [],
      "def": "Thick filament protein whose heads pull actin to shorten a sarcomere.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-19",
      "term": "osteoblast",
      "aliases": [
        "osteoblasts"
      ],
      "def": "A bone-forming cell that secretes new bone matrix.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-20",
      "term": "osteoclast",
      "aliases": [
        "osteoclasts"
      ],
      "def": "A cell that breaks bone down and releases its minerals.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-21",
      "term": "cartilage",
      "aliases": [],
      "def": "Firm, flexible connective tissue that cushions joints and shapes some structures.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-22",
      "term": "insulin",
      "aliases": [],
      "def": "Pancreatic beta-cell hormone that lowers blood glucose.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-23",
      "term": "glucagon",
      "aliases": [],
      "def": "Pancreatic alpha-cell hormone that raises blood glucose.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-24",
      "term": "antidiuretic hormone",
      "aliases": [
        "ADH"
      ],
      "def": "Hormone that makes kidneys reabsorb more water, reducing urine output.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-25",
      "term": "aldosterone",
      "aliases": [],
      "def": "Adrenal cortex hormone that increases sodium reabsorption in the kidneys.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-26",
      "term": "nephron",
      "aliases": [],
      "def": "The microscopic filtering unit of the kidney.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-27",
      "term": "glomerulus",
      "aliases": [
        "glomerular"
      ],
      "def": "The capillary tuft where blood plasma is first filtered in a nephron.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-28",
      "term": "antibody",
      "aliases": [
        "antibodies"
      ],
      "def": "A protein made by plasma cells that binds one specific antigen.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-29",
      "term": "epidermis",
      "aliases": [],
      "def": "The thin outer skin layer, without blood vessels of its own.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-30",
      "term": "dermis",
      "aliases": [],
      "def": "The deeper skin layer holding vessels, nerves, follicles, and glands.",
      "category": "ap",
      "subcategory": "Human Anatomy & Physiology",
      "teasSection": "Science",
      "hesiSection": "Anatomy and Physiology"
    },
    {
      "id": "gl-science-31",
      "term": "mitochondrion",
      "aliases": [
        "mitochondria"
      ],
      "def": "Organelle that makes most ATP by aerobic respiration.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-32",
      "term": "ribosome",
      "aliases": [
        "ribosomes"
      ],
      "def": "The cell structure that builds proteins from messenger RNA.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-33",
      "term": "prokaryote",
      "aliases": [
        "prokaryotes",
        "prokaryotic"
      ],
      "def": "A cell without a membrane-bound nucleus, such as a bacterium.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-34",
      "term": "osmosis",
      "aliases": [],
      "def": "Diffusion of water across a membrane toward higher solute concentration.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-35",
      "term": "hypertonic",
      "aliases": [],
      "def": "Having more solute than the cell, so the cell loses water.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-36",
      "term": "enzyme",
      "aliases": [
        "enzymes"
      ],
      "def": "A protein that speeds one reaction by lowering activation energy.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-37",
      "term": "amino acid",
      "aliases": [
        "amino acids"
      ],
      "def": "One of the building blocks linked together to make proteins.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-38",
      "term": "nucleotide",
      "aliases": [
        "nucleotides"
      ],
      "def": "A sugar, phosphate, and base unit of DNA or RNA.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-39",
      "term": "transcription",
      "aliases": [],
      "def": "Copying a gene’s DNA sequence into messenger RNA.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-40",
      "term": "translation",
      "aliases": [],
      "def": "Building a protein at a ribosome by reading mRNA codons.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-41",
      "term": "codon",
      "aliases": [],
      "def": "Three mRNA bases that specify one amino acid or a stop.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-42",
      "term": "mitosis",
      "aliases": [],
      "def": "Cell division making two identical diploid cells for growth and repair.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-43",
      "term": "meiosis",
      "aliases": [],
      "def": "Cell division making four varied haploid gametes.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-44",
      "term": "allele",
      "aliases": [
        "alleles"
      ],
      "def": "One version of a gene.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-45",
      "term": "genotype",
      "aliases": [],
      "def": "The allele pair an organism carries for a trait.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-46",
      "term": "phenotype",
      "aliases": [],
      "def": "The observable trait that results from genes and environment.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-47",
      "term": "haploid",
      "aliases": [],
      "def": "Having one set of chromosomes, as gametes do.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-48",
      "term": "diploid",
      "aliases": [],
      "def": "Having two sets of chromosomes, as most body cells do.",
      "category": "biology",
      "subcategory": "Biology",
      "teasSection": "Science",
      "hesiSection": "Biology"
    },
    {
      "id": "gl-science-49",
      "term": "proton",
      "aliases": [
        "protons"
      ],
      "def": "Positively charged nuclear particle; its count defines the element.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-50",
      "term": "neutron",
      "aliases": [
        "neutrons"
      ],
      "def": "Uncharged nuclear particle with about the mass of a proton.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-51",
      "term": "electron",
      "aliases": [
        "electrons"
      ],
      "def": "Negatively charged particle occupying regions around the nucleus.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-52",
      "term": "isotope",
      "aliases": [
        "isotopes"
      ],
      "def": "Atoms of one element with different neutron numbers.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-53",
      "term": "ionic bond",
      "aliases": [
        "ionic"
      ],
      "def": "Attraction between oppositely charged ions after electron transfer.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-54",
      "term": "covalent bond",
      "aliases": [
        "covalent"
      ],
      "def": "A bond formed by sharing electron pairs between atoms.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-55",
      "term": "density",
      "aliases": [],
      "def": "Mass per unit volume.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-56",
      "term": "reactant",
      "aliases": [
        "reactants"
      ],
      "def": "A starting substance in a chemical reaction.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-57",
      "term": "catalyst",
      "aliases": [
        "catalysts"
      ],
      "def": "A substance that speeds a reaction and is regenerated at the end.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-58",
      "term": "exothermic",
      "aliases": [],
      "def": "Releasing heat to the surroundings.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-59",
      "term": "endothermic",
      "aliases": [],
      "def": "Absorbing heat from the surroundings.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-60",
      "term": "solute",
      "aliases": [],
      "def": "The substance dissolved in a solution.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-61",
      "term": "solvent",
      "aliases": [],
      "def": "The substance that does the dissolving in a solution.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-62",
      "term": "saturated solution",
      "aliases": [
        "saturated"
      ],
      "def": "A solution holding the maximum solute that can dissolve at that temperature.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-63",
      "term": "pH",
      "aliases": [],
      "def": "A logarithmic scale of acidity: below 7 acidic, above 7 basic.",
      "category": "chemistry",
      "subcategory": "Chemistry",
      "teasSection": "Science",
      "hesiSection": "Chemistry"
    },
    {
      "id": "gl-science-64",
      "term": "independent variable",
      "aliases": [],
      "def": "The factor an experimenter deliberately changes.",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "teasSection": "Science"
    },
    {
      "id": "gl-science-65",
      "term": "dependent variable",
      "aliases": [],
      "def": "The outcome measured in an experiment.",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "teasSection": "Science"
    },
    {
      "id": "gl-science-66",
      "term": "control group",
      "aliases": [],
      "def": "The untreated group used as a baseline for comparison.",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "teasSection": "Science"
    },
    {
      "id": "gl-science-67",
      "term": "hypothesis",
      "aliases": [],
      "def": "A testable prediction that an experiment can support or refute.",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "teasSection": "Science"
    },
    {
      "id": "gl-science-68",
      "term": "meniscus",
      "aliases": [],
      "def": "The curved surface of a liquid in a narrow container.",
      "category": "reasoning",
      "subcategory": "Scientific Reasoning",
      "teasSection": "Science"
    },
    {
      "id": "gl-science-69",
      "term": "inertia",
      "aliases": [],
      "def": "The tendency of an object to keep its state of motion.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    },
    {
      "id": "gl-science-70",
      "term": "kinetic energy",
      "aliases": [],
      "def": "Energy of motion, depending on mass and speed.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    },
    {
      "id": "gl-science-71",
      "term": "potential energy",
      "aliases": [],
      "def": "Stored energy, such as from height or stretch.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    },
    {
      "id": "gl-science-72",
      "term": "refraction",
      "aliases": [
        "refracts"
      ],
      "def": "Bending of light as it changes speed between materials.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    },
    {
      "id": "gl-science-73",
      "term": "conduction",
      "aliases": [],
      "def": "Heat transfer through a solid by particle collisions.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    },
    {
      "id": "gl-science-74",
      "term": "friction",
      "aliases": [],
      "def": "A surface force that opposes sliding motion.",
      "category": "physics",
      "subcategory": "Physics",
      "hesiSection": "Physics"
    }
  ]
};
if (typeof window !== "undefined") window.TEAS_CONTENT_SCIENCE = TEAS_CONTENT_SCIENCE;
if (typeof module !== "undefined" && module.exports) module.exports = TEAS_CONTENT_SCIENCE;

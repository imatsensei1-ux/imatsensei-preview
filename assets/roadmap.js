/* IMAT Sensei roadmap: the data and the planner. Page code is in roadmap/index.html.
   Question counts: the 240 questions of the Ministry papers 2023 to 2026, sorted by chapter for the 2027 books.
   Hours per chapter are our own planning estimate for a student who starts from zero. */
var RM = (function () {
  var SUB = {
    bio: { n: 'Biology', q: 23, of: 92, share: 40 },
    chem: { n: 'Chemistry', q: 15, of: 60, share: 27 },
    phys: { n: 'Physics', q: 6, of: 24, share: 11 },
    math: { n: 'Maths', q: 7, of: 28, share: 13 },
    logic: { n: 'Logic and reading', q: 9, of: 36, share: 9 }
  };
  var ORDER = ['bio', 'chem', 'phys', 'math', 'logic'];
  /* [chapter, what to master, [2023,2024,2025,2026], hours, priority 3 top / 2 high / 1 medium / 0 lower, [[video id, title, minutes]]] */
  var CH = {
    bio: [
      ['The chemistry of life', 'Water and hydrogen bonds, carbohydrates, lipids, the four levels of protein structure, nucleotides', [0, 3, 1, 1], 7, 2, [['aoGibs3CbYM', 'Carbohydrates', 49], ['2VmxxAx_hcg', 'Lipids and proteins', 43], ['c_DR01XM_VY', 'Nucleic acids', 16]]],
      ['Cell structure', 'Every organelle and its job, prokaryotic against eukaryotic cells, animal against plant cells, the cytoskeleton', [3, 5, 2, 0], 9, 3, [['lgwNKE6Mu4w', 'Cell structure and organelles', 52], ['vt91Iz0c4P4', 'Organelles with one and two membranes', 65]]],
      ['Prokaryotes and viruses', 'The bacterial cell and its wall, plasmids, how a virus copies itself', [1, 0, 0, 2], 4, 2, []],
      ['Membranes and transport', 'The fluid mosaic model, diffusion, osmosis and tonicity, active transport, endocytosis and exocytosis', [0, 2, 1, 2], 6, 2, [['GvOy3tdy75Q', 'Cell membrane and transport', 67]]],
      ['Enzymes and energy', 'Activation energy, the active site, competitive and non-competitive inhibition, ATP, NAD and FAD', [2, 2, 4, 2], 8, 3, [['uvKrz7C5740', 'Enzymes', 63]]],
      ['Cellular respiration', 'Glycolysis, the Krebs cycle, the electron transport chain, fermentation: where each step happens and what goes in and out', [3, 2, 7, 1], 13, 3, [['tI3WcCiTcMg', 'Cellular respiration', 97]]],
      ['Photosynthesis', 'The light reactions, the Calvin cycle, where the oxygen comes from', [1, 0, 0, 1], 6, 1, [['zneGcKb4-5w', 'Photosynthesis', 62]]],
      ['DNA and its replication', 'The double helix, base pairing, helicase, primase, polymerase and ligase, leading and lagging strand', [3, 2, 0, 2], 8, 3, [['3qNornx_fAI', 'DNA, RNA and the central dogma', 29], ['UDxaTm4ISg8', 'DNA replication', 39]]],
      ['From gene to protein', 'Transcription, RNA processing, the genetic code, translation, how genes are switched on and off', [1, 4, 0, 1], 10, 3, [['LUWl8S1H3UU', 'Transcription', 38]]],
      ['Cell division', 'The cell cycle, mitosis step by step, meiosis, crossing over, counting chromosomes', [0, 0, 0, 1], 8, 2, [['990-2GCx1KI', 'Cell cycle, mitosis and meiosis', 58]]],
      ['Inheritance', 'Mendel, Punnett squares, codominance, blood groups, X-linked traits, reading a pedigree', [3, 2, 0, 2], 12, 3, [['73cjloj6E88', 'Mendel, dominance and pedigrees', 60], ['dJdakDeZ-Js', 'Blood groups, linkage and sex-linked genes', 47]]],
      ['Mutation, evolution and biotechnology', 'Point and chromosome mutations, natural selection, PCR, restriction enzymes, cloning', [2, 1, 0, 2], 8, 2, []],
      ['Tissues and homeostasis', 'The four tissue types, negative feedback, control of temperature', [1, 0, 1, 1], 4, 1, []],
      ['Bones and muscles', 'Osteoblasts and osteoclasts, the sarcomere, how a muscle contracts', [1, 0, 4, 0], 7, 1, [['1pJdMxd0lps', 'Bones, joints and muscles', 81]]],
      ['Circulation and gas exchange', 'The path of the blood through the heart, blood cells, haemoglobin, the alveoli', [0, 0, 1, 2], 8, 1, [['Ynxb_BafXAY', 'Heart and circulation', 67], ['0ExISMd8a1U', 'Gas exchange', 73]]],
      ['Nerves', 'The neuron, the action potential, the synapse', [0, 0, 0, 0], 5, 0, []],
      ['Hormones', 'Which gland makes which hormone, insulin and glucagon, the pituitary', [2, 0, 1, 1], 5, 1, []],
      ['Digestion and the liver', 'Which enzyme works where, absorption in the small intestine, bile, the jobs of the liver', [0, 0, 1, 2], 5, 1, [['zAQssJkdIiQ', 'Digestive system', 76]]],
      ['Kidneys', 'The nephron, filtration and reabsorption, ADH', [0, 0, 0, 0], 4, 0, []],
      ['Immunity', 'Innate and adaptive immunity, B and T cells, antibodies, vaccines', [0, 0, 0, 0], 5, 0, []],
      ['Reproduction and life cycles', 'Gametes, the hormones of the menstrual cycle, fertilisation', [0, 0, 0, 0], 5, 0, []]
    ],
    chem: [
      ['Matter', 'States of matter, changes of state, mixtures and how to separate them', [1, 0, 0, 0], 2, 1, []],
      ['The atom', 'Protons, neutrons, electrons, isotopes, ions, electron configurations', [1, 0, 1, 2], 6, 3, []],
      ['The periodic table', 'Groups and periods, atomic radius, ionisation energy, electronegativity', [1, 0, 1, 0], 4, 1, []],
      ['Chemical bonds', 'Ionic, covalent and metallic bonds, polarity, Lewis structures', [0, 0, 2, 0], 6, 1, []],
      ['Shapes and forces between molecules', 'VSEPR shapes, sp, sp² and sp³, hydrogen bonds, boiling points', [3, 0, 0, 1], 5, 2, []],
      ['Names and families of compounds', 'Oxides, acids, bases and salts: from name to formula and back', [0, 1, 1, 1], 6, 2, []],
      ['The mole and chemical equations', 'Moles, molar mass, balancing, limiting reagent. You need it in five other chapters', [1, 3, 0, 0], 10, 2, []],
      ['Gases', 'PV = nRT, the laws of Boyle, Charles and Gay-Lussac, partial pressure', [1, 3, 1, 1], 6, 3, []],
      ['Solutions', 'Molarity, dilution, percentages, solubility', [0, 2, 0, 0], 6, 1, []],
      ['Energy and speed of reactions', 'Exothermic and endothermic, activation energy, catalysts, what changes the rate', [0, 0, 1, 2], 6, 2, []],
      ['Chemical equilibrium', 'The constant K, Le Chatelier', [1, 0, 1, 0], 6, 1, []],
      ['Acids and bases', 'Arrhenius, Brønsted and Lewis, pH, strong and weak, buffers, salts in water', [3, 3, 2, 2], 10, 3, []],
      ['Oxidation and reduction', 'Oxidation numbers, who loses and who gains, balancing redox equations', [1, 1, 2, 3], 9, 3, []],
      ['Carbon and hydrocarbons', 'Alkanes, alkenes, alkynes, benzene, isomers, naming', [1, 1, 1, 1], 7, 2, []],
      ['Functional groups', 'Alcohols, aldehydes, ketones, acids, esters, amines, amides', [1, 1, 0, 2], 8, 2, []],
      ['The molecules of life', 'Sugars, amino acids and fats, seen as chemistry', [0, 0, 2, 0], 4, 1, []]
    ],
    phys: [
      ['Units and vectors', 'SI units, prefixes, powers of ten, scalars and vectors', [0, 0, 0, 0], 2, 1, []],
      ['Motion in a straight line', 'Speed and velocity, acceleration, graphs of motion, free fall', [1, 0, 1, 2], 5, 3, []],
      ["Forces and Newton's laws", 'The three laws, weight, friction, drawing the forces', [0, 0, 1, 0], 5, 2, []],
      ['Curved motion and gravity', 'Two-dimensional motion, centripetal force, the law of gravitation', [0, 0, 1, 0], 4, 1, []],
      ['Work, energy and power', 'Kinetic and potential energy, conservation, power', [0, 1, 0, 2], 5, 3, []],
      ['Momentum and collisions', 'Impulse, conservation of momentum, elastic and inelastic', [1, 0, 0, 0], 3, 1, []],
      ['Moments and balance', 'Levers, torque, the centre of mass', [0, 0, 0, 0], 3, 1, []],
      ['Oscillations and waves', 'Period, frequency, wavelength, speed of a wave', [0, 2, 0, 1], 5, 2, []],
      ['Fluids', 'Density, pressure, Pascal, Archimedes, flow', [0, 0, 1, 1], 5, 2, []],
      ['Temperature and heat', 'Kelvin, specific heat, latent heat, how heat travels', [1, 0, 0, 0], 3, 1, []],
      ['Gases and thermodynamics', 'Gas laws, work and heat, the first and the second law', [1, 1, 0, 0], 5, 2, []],
      ['Electric charge and field', "Coulomb's law, the electric field, potential, capacitors", [1, 0, 0, 1], 5, 3, []],
      ['Current and circuits', "Ohm's law, resistors in series and in parallel, power", [0, 1, 2, 0], 6, 3, []],
      ['Magnetism and induction', 'Force on a moving charge and on a wire, induced current', [0, 1, 0, 0], 4, 1, []]
    ],
    math: [
      ['Numbers and sets', 'Sets of numbers, order of operations, factors, union and intersection', [0, 0, 1, 0], 3, 1, []],
      ['Percentages and ratios', 'Percentage change, averages, turning words into an equation', [1, 0, 1, 0], 4, 2, []],
      ['Powers and roots', 'Laws of powers, scientific notation, simplifying roots', [1, 1, 0, 0], 3, 2, []],
      ['Logarithms', 'The definition, the three laws, simple log equations', [0, 1, 0, 1], 4, 2, []],
      ['Polynomials and algebraic fractions', 'Factoring, special products, cancelling correctly', [0, 0, 1, 0], 4, 1, []],
      ['Equations and systems', 'Linear, quadratic, systems, when there is no solution', [0, 0, 2, 0], 5, 2, []],
      ['Inequalities', 'Sign charts, quadratics, fractions, roots. The only maths topic that came in all four papers', [2, 1, 1, 2], 6, 3, []],
      ['Functions and graphs', 'Domain and range, shifts, exponential and log graphs', [1, 0, 0, 0], 5, 1, []],
      ['Trigonometry', 'The unit circle, sine and cosine of the main angles, basic identities', [1, 1, 1, 0], 6, 3, []],
      ['Triangles and polygons', 'Pythagoras, similar triangles, areas, angles', [0, 0, 0, 0], 3, 1, []],
      ['The circle', 'Arc, sector, tangent, angles in a circle', [0, 1, 0, 0], 2, 1, []],
      ['Solids', 'Volume and surface of prism, cylinder, cone and sphere', [0, 1, 0, 0], 3, 1, []],
      ['Coordinates and conics', 'Slope, distance, line equations, circle and parabola', [1, 0, 0, 2], 6, 3, []],
      ['Counting and probability', 'Permutations, combinations, dice and balls, independent events', [1, 1, 0, 1], 6, 3, []],
      ['Statistics', 'Mean, median, mode, reading a graph', [0, 0, 0, 0], 2, 1, []]
    ],
    logic: [
      ['Reading a text', 'Main idea, what the text says and what it does not say', [1, 1, 4, 3], 7, 3, []],
      ['Sentences with "if"', 'The contrapositive, the opposite of "all" and of "at least one"', [0, 1, 2, 1], 4, 3, []],
      ['Numbers in words', 'Percentages, ratios and sequences hidden in a short story', [0, 2, 0, 2], 4, 3, []],
      ['Step-by-step puzzles', 'Who sits where, clocks, cubes, arrangements', [2, 0, 3, 1], 5, 3, []],
      ['Sentences with "all" and "some"', 'Draw the circles, then answer', [0, 0, 0, 1], 2, 2, []],
      ['Tables and graphs', 'Finding the one number you need', [1, 1, 0, 0], 2, 2, []],
      ['Institutions and economy', 'The EU, the UN, how a state works, basic economic terms', [1, 0, 0, 1], 3, 1, []],
      ['History and literature', 'The world wars, main dates of the twentieth century, famous novels', [2, 2, 0, 0], 3, 1, []],
      ['Arguments', 'Conclusion, assumption, flaw', [2, 0, 0, 0], 1, 1, []],
      ['Grammar and shapes', 'Small grammar points, folding and turning shapes', [0, 2, 0, 0], 1, 1, []],
      ['Other general knowledge', 'Art, music, science, countries. Only if you have time', [0, 0, 0, 0], 2, 0, []]
    ]
  };
  /* A tutor's note for every chapter: [what to do with it, what students often get wrong, why it matters (Biology only), picture from the book] */
  var NOTE = {
    bio: [
      ['Draw one sugar, one amino acid and one nucleotide from memory and label their groups.', 'Starch and cellulose are both made of glucose. Only the bond is different.', 'Three questions of the 2024 paper came from here, and every later chapter speaks this language.', 'water'],
      ['Cover the labels on the drawing and name every part with its job.', 'Ribosomes and centrioles have no membrane. The nucleus, the mitochondrion and the chloroplast have two.', 'Ten questions in four papers. Most of them describe a job and ask for the organelle.', 'animal_cell'],
      ['Make two columns, prokaryotic and eukaryotic, and fill them without the book.', 'Bacteria do have ribosomes, the smaller 70S ones. Viruses have none.', 'A short chapter that gave two questions in 2026.', 'bacterium'],
      ['Draw a red blood cell in three solutions, hypotonic, isotonic and hypertonic, and write what happens.', 'Water moves to the side where there is more dissolved.', 'Two questions in 2024 and two in 2026. Osmosis is where most students lose the mark.', 'membrane'],
      ['Draw the energy curve with and without the enzyme, then the two kinds of inhibition.', 'An enzyme lowers the activation energy. The energy of the products stays the same.', 'It came in all four papers, and four times in 2025.', 'activation'],
      ['Follow six carbon atoms from glucose to carbon dioxide on one blank page.', 'The oxygen you breathe in ends up in water, not in carbon dioxide.', 'No chapter was asked more often: 13 questions in four papers, seven of them in 2025. Give it your best hours.', 'resp_overview'],
      ['Draw a chloroplast and put the light reactions and the Calvin cycle in the right place.', 'The oxygen comes from the water, not from the carbon dioxide.', 'Learn it straight after respiration. You will recognise half of it.', 'photo_overview'],
      ['Draw one replication fork and write the job of each enzyme next to it.', 'DNA polymerase builds only from 5′ to 3′. That is why one strand is made in pieces.', 'Seven questions in four papers, often about one enzyme and what it does.', 'fork'],
      ['Write a short DNA strand and turn it into mRNA, then into amino acids.', 'The codon is on the mRNA, the anticodon on the tRNA.', 'Four questions in 2024. If you know the order of the steps, you have half of them.', 'translation'],
      ['Draw meiosis with two pairs of chromosomes and count them at every stage.', 'Homologous chromosomes separate in meiosis I, sister chromatids in meiosis II.', 'Only one question so far, but inheritance makes no sense without it.', 'meiosis'],
      ['Solve five crosses and two family trees on paper.', 'If two healthy parents have an affected child, the condition is recessive.', 'Seven questions in four papers, and most are small puzzles. You learn them with a pencil, not by reading.', 'pedigree'],
      ['Explain PCR to someone in three steps, with the temperatures.', 'A single animal does not evolve. A population does.', 'Three topics in one chapter. It gave two questions in 2023 and two in 2026.', 'pcr'],
      ['Name the tissue in the alveoli, the skin, the intestine and a tendon.', '"Negative" feedback is nothing bad. It brings a value back to normal.', 'Quick to learn, and it gave a question in three of the four papers.', 'epithelia'],
      ['Draw a sarcomere twice, relaxed and contracted.', 'The filaments do not get shorter. They slide past each other.', 'Four questions in 2025, none in 2026. Learn the sarcomere well and the rest quickly.', 'sarcomere'],
      ['Follow one drop of blood from the big toe to the lungs and back, and name every valve.', 'The pulmonary artery carries blood that is poor in oxygen.', 'Two questions in 2026. The path of the blood has to come without thinking.', 'heart'],
      ['Draw the action potential and write which ion moves at each part.', 'Sodium flows in first. Potassium flows out after it.', 'Not asked since 2023, but on the official list. One careful reading is enough for now.', 'neuron'],
      ['Make a table with gland, hormone and effect. Then cover one column.', 'Glucagon is a hormone. Glycogen is a store of glucose.', 'Four questions in four papers, each about one gland or one hormone.', 'glucose'],
      ['Follow a piece of bread and a piece of meat from the mouth to the blood.', 'Bile is made in the liver and only stored in the gallbladder. There is no enzyme in it.', 'One question in 2025 and two in 2026.', 'digestive_tract'],
      ['Draw a nephron and mark where water, salt and glucose leave it.', 'With more ADH the urine becomes more concentrated, not less.', 'Not asked since 2023. Learn the nephron as one drawing and you have most of it.', 'nephron'],
      ['Draw who calls whom: antigen-presenting cell, helper T cell, B cell, cytotoxic T cell.', 'Antibodies are made by plasma cells, and these come from B cells.', 'Not asked since 2023, but easy marks if it comes.', 'immune'],
      ['Draw the four hormone curves of the menstrual cycle.', 'The peak of LH starts ovulation. Progesterone is high after it, not before.', 'Not asked since 2023. The hormones of the cycle are the part to know.', 'menstrual']
    ],
    chem: [
      ['Sketch the heating curve of water and name each part.', 'While ice is melting, the temperature does not rise.'],
      ['Write the configurations of the first 20 elements and of five ions.', 'Isotopes differ only in their neutrons.'],
      ['Draw the table empty and add three arrows: radius, ionisation energy, electronegativity.', 'Within a period, atoms get smaller from left to right.'],
      ['Draw Lewis structures for water, ammonia, carbon dioxide and nitrogen.', 'Carbon dioxide has polar bonds, but the molecule as a whole is not polar.'],
      ['Give shape and angle for CH₄, NH₃, H₂O, BF₃ and CO₂.', 'Lone pairs push harder than bonds. That is why the angle in water is only 104.5°.'],
      ['Write twenty formulas from their names, ten acids and ten salts.', 'Sulfate, sulfite and sulfide are three different ions.'],
      ['Solve ten small problems and write the unit on every line.', 'To find the limiting reagent, compare moles and never grams.'],
      ['Do six problems with PV = nRT and look at the units first.', 'The temperature always goes in as kelvin.'],
      ['Five dilutions and five molarities, by hand.', 'Molarity uses the volume of the whole solution, not of the water you added.'],
      ['Draw an energy diagram and mark ΔH, the activation energy and what a catalyst changes.', 'A catalyst makes a reaction faster. It does not change ΔH.'],
      ['Take one reaction and push it four ways: concentration, pressure, temperature, catalyst.', 'Only the temperature changes the value of K.'],
      ['Ten pH problems without a calculator, strong acids first.', 'One step on the pH scale means ten times, not one more.'],
      ['Give the oxidation numbers in ten compounds, then balance five equations.', 'The oxidising agent is the one that is reduced.'],
      ['Draw and name every isomer of C₅H₁₂ and of C₄H₈.', 'Benzene has no fixed double bonds. All its C–C bonds are equally long.'],
      ['Make one card for each group: drawing, name, one example.', 'In an aldehyde the C=O is at the end of the chain, in a ketone it is inside.'],
      ['Mark the functional groups in glucose, in an amino acid and in a fat.', 'A peptide bond is an amide group.']
    ],
    phys: [
      ['Change twenty units, then do five problems with powers of ten.', 'Checking the units often shows you which option is wrong.'],
      ['Draw position, speed and acceleration of one falling ball in three graphs.', 'On a speed graph the slope is the acceleration and the area is the distance.'],
      ['Draw all the forces in six situations before you write any formula.', 'Action and reaction act on two different bodies, so they never cancel.'],
      ['Split a throw into two motions and solve each one alone.', 'At the highest point the vertical speed is zero, but the acceleration is still g.'],
      ['Solve three problems twice, once with forces and once with energy.', 'At double the speed, the kinetic energy is four times as large.'],
      ['Work through two collisions that stick together and two that bounce.', 'Kinetic energy is conserved only in elastic collisions.'],
      ['Balance three seesaws and one crane on paper.', 'The arm is the distance at a right angle to the force.'],
      ['Find period, frequency and wavelength in five drawings.', 'When a wave enters another material, its frequency stays the same.'],
      ['Decide for five objects whether they float, and how much of them is under water.', 'The push upwards depends on the fluid that is pushed away.'],
      ['Solve two mixing problems and one with melting ice.', 'Heat and temperature are not the same thing.'],
      ['Draw the four gas processes in a pressure and volume diagram.', 'In an adiabatic process no heat moves, but the temperature can still change.'],
      ['Draw the field lines of one charge, then of two.', 'At double the distance the force is four times smaller.'],
      ['Solve ten circuits: first the total resistance, then the current.', 'Resistors in parallel give less than the smallest of them.'],
      ['Practise the right-hand rule on five drawings.', 'A magnetic field does nothing to a charge that is at rest.']
    ],
    math: [
      ['Ten calculations with brackets and fractions, without a calculator.', '−3² is −9, but (−3)² is 9.'],
      ['Turn five short stories into equations.', 'Up 20% and then down 20% does not bring you back to the start.'],
      ['Simplify fifteen expressions with powers and roots.', '√(a² + b²) is not a + b.'],
      ['Solve ten small log equations in your head.', 'log(a · b) can be split. log(a + b) cannot.'],
      ['Factor ten trinomials, and ten more tomorrow.', 'You may cancel factors, but never single terms.'],
      ['Solve five quadratics and three systems, and test every answer.', 'If you squared both sides, one of the answers may be false.'],
      ['Draw the sign chart for eight of them.', 'If you multiply by a negative number, the sign turns round.'],
      ['Draw x², 1/x, √x, the exponential and the log from memory.', 'f(x − 2) moves the graph to the right, not to the left.'],
      ['Fill an empty unit circle with the main angles.', 'A sine is never greater than 1. Cross out any option that is.'],
      ['Find areas and angles in eight drawings.', 'If every side is doubled, the area is four times as large.'],
      ['Find arc and sector for five angles.', 'An angle drawn in a half circle is always 90°.'],
      ['Write the volume formulas from memory, then use each one once.', 'A cone is one third of the cylinder around it.'],
      ['Write the line through two points five times, then two circles and a parabola.', 'The slopes of two perpendicular lines multiply to −1.'],
      ['Solve ten problems with balls and dice, and write down what you are counting.', '"At least one" is 1 minus "none".'],
      ['Find mean, median and mode in three short lists.', 'Put the list in order before you look for the median.']
    ],
    logic: [
      ['Read one English article a day and write its main idea in one sentence.', 'An option can be true in the world and still be wrong, because the text does not say it.'],
      ['Write ten sentences with "if", and next to each one its contrapositive.', '"If A then B" does not mean "if B then A".'],
      ['Solve six word problems and underline what is really asked.', 'Look at the unit in the question. Minutes or hours?'],
      ['Solve three seating puzzles with a small table.', 'Start with the clue that fixes the most places.'],
      ['Draw circles for eight sentences.', 'The opposite of "all" is "at least one is not". It is not "none".'],
      ['Answer six questions from two tables, against the clock.', 'Read the title and the units before the numbers.'],
      ['Learn one table a day with the right side covered.', 'The Council of Europe is not part of the European Union.'],
      ['Draw a line with twenty dates and put the events on it.', 'Know the century first and the year second.'],
      ['Underline the conclusion in six short texts.', 'The conclusion is not always the last sentence.'],
      ['Do five sentences and five folded cubes.', 'When a cube is unfolded, two opposite faces never share an edge.'],
      ['Read the summary tables once.', 'Two hours for this are enough. Your marks are somewhere else.']
    ]
  };
  /* A different note for every week of practice and of full papers */
  var DRILL = [
    'From now on you learn by answering. Twenty questions take half an hour. Finding out why the wrong ones were wrong takes longer, and that part is the real lesson.',
    'Open your mistake notebook before you open any new question.',
    'Mix two chapters in one set. In the exam nobody tells you which chapter a question belongs to.',
    'If a set goes badly, do not do another one on the same day. Read the summary, sleep, and come back.',
    'Do one set in a noisy place this week. The test room will not be silent either.',
    'Look at how you lose marks: not known, not read carefully, or no time. Each one needs a different cure.',
    'Put Maths and Physics at the start of the day this week, while your head is fresh.',
    'Write the five facts you forget every time on one card and carry it with you.'];
  var PAPER = [
    'The first papers feel worse than you expect. That is normal. Finish them anyway, down to the last question.',
    'After the paper, sort the marks you lost into three piles: did not know, did not read, no time.',
    'Try the sections in another order. Keep the one that gave you the calmest start.',
    'Look at the clock only three times: after 30, 60 and 90 minutes.',
    'Count the marks you lost on questions that you left blank although you had crossed out two options.',
    'Same chair, same hour, same breakfast. The more boring the paper feels, the better.',
    'Stop adding new material. What you repeat now stays.',
    'Put your last three scores next to each other. The middle one is your real level.'];
  /* id: [name, city for the title, non-EU 2025, non-EU 2026, EU 2026 third round]. Same figures as the cut-offs guide. */
  var UNI = {
    milan: ['Milan (Statale)', 'Milan', 72.9, 80.6, 74.2], bologna: ['Bologna', 'Bologna', 71.1, 77.9, 70.4], sapienza: ['Rome La Sapienza', 'Rome', 65.8, 75.7, 72.6],
    pavia: ['Pavia', 'Pavia', 71.9, 75.3, 70.0], bicocca: ['Milano-Bicocca', 'Bergamo', 65.1, 75.2, 71.9], federico: ['Naples Federico II', 'Naples', 63.1, 74.5, 68.8],
    turin: ['Turin', 'Turin', 67.1, 73.8, 70.0], medtech: ['Padova MedTech', 'Padova', null, 73.7, 68.0], marche: ['Marche (Ancona)', 'Ancona', 58.2, 73.0, 67.4],
    padova: ['Padova', 'Padova', 65.4, 72.9, 68.0], parma: ['Parma', 'Parma', 67.6, 71.5, 67.7], messina: ['Messina', 'Messina', 57.8, 70.8, 65.0],
    torvergata: ['Rome Tor Vergata', 'Rome', 69.1, 70.7, 67.7], vanvitelli: ['Naples Vanvitelli', 'Naples', 66.2, 70.4, 66.6], bari: ['Bari', 'Bari', 50.9, 69.9, 65.8],
    catania: ['Catania', 'Catania', 61.6, 69.6, 65.1], cagliari: ['Cagliari', 'Cagliari', 54.7, 61.5, 64.7], florence: ['Florence (EU only)', 'Florence', null, null, 68.0]
  };
  /* Visa pre-enrolment deadlines of the 2026 cycle, where we found them in the university's own notice or in two sources */
  var PRE = { sapienza: '30 June', messina: '20 July', catania: '31 July, and it stopped accepting earlier because the limit was reached', pavia: '31 August', turin: '11 September' };
  /* Scholarship application deadlines of the 2026 cycle */
  var DSU = { sapienza: ['Lazio', '22 July'], torvergata: ['Lazio', '22 July'], bologna: ['Emilia-Romagna', '24 August'], parma: ['Emilia-Romagna', '24 August'], turin: ['Piedmont', '4 September'], pavia: ['Pavia', '15 September'] };

  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  function day(y, m, d) { return new Date(y, m, d, 12); }
  function add(d, n) { return day(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function diff(a, b) { return Math.round((b - a) / 864e5); }
  function monday(d) { var x = day(d.getFullYear(), d.getMonth(), d.getDate()), w = (x.getDay() + 6) % 7; return w ? add(x, 7 - w) : x; }
  function readyFor(y) { var d = day(y, 8, 13); return add(d, -d.getDay()); }            /* last Sunday up to 13 September */
  function examYear(start) { var y = start.getFullYear(); return diff(start, readyFor(y)) < 20 ? y + 1 : y; }
  function fmt(d, y) { return d.getDate() + ' ' + MON[d.getMonth()] + (y ? ' ' + d.getFullYear() : ''); }
  function sum(a, f) { return a.reduce(function (s, x) { return s + (f ? f(x) : x); }, 0); }
  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1].replace(/^([A-Z])(?=[a-z])/, function (x) { return x.toLowerCase(); }); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function tot(c) { return sum(c[2]); }

  var WEAK = [1.25, 1, .65], LEVEL = [1, .6, .28];
  var DAYS = { 6: [0, 2, 4, 5], 10: [0, 1, 3, 4, 5] }, PER = { 6: 2, 10: 2, 15: 2, 20: 3, 25: 3, 35: 4 };

  /* Share n sessions between the subjects, at least one each */
  function split(n, w) {
    var out = {}, keys = Object.keys(w), s = sum(keys, function (k) { return w[k]; });
    keys.forEach(function (k) { out[k] = 1; });
    for (var left = n - keys.length; left > 0; left--) {
      var best = keys.reduce(function (a, k) { return w[k] / s * n - out[k] > w[a] / s * n - out[a] ? k : a; }, keys[0]);
      out[best]++;
    }
    return out;
  }
  /* Lay sessions out over the days so that a subject does not come twice on one day if that can be avoided */
  function lay(sess, days, per) {
    var left = {}, grid = days.map(function (d) { return { d: d, s: [] }; });
    ORDER.forEach(function (k) { if (sess[k]) left[k] = sess[k].slice(); });
    for (var r = 0; r < per; r++) grid.forEach(function (g) {
      var ks = Object.keys(left).filter(function (k) { return left[k].length; }); if (!ks.length) return;
      var used = g.s.map(function (x) { return x.k; }), free = ks.filter(function (k) { return used.indexOf(k) < 0; });
      var pick = (free.length ? free : ks).reduce(function (a, k) { return left[k].length > left[a].length ? k : a; });
      left[pick].pop(); g.s.push({ k: pick });
    });
    /* fill in the sessions of each subject in the order of the days */
    var at = {}; grid.forEach(function (g) { g.s = g.s.map(function (x) { at[x.k] = at[x.k] || 0; return sess[x.k][at[x.k]++]; }); });
    return grid;
  }

  function build(a) {
    var start = a.start, year = examYear(start), ready = readyFor(year), W = Math.round((diff(start, ready) + 1) / 7);
    var days = DAYS[a.hr] || [0, 1, 2, 3, 4, 5], per = PER[a.hr] || 2, mins = Math.round(a.hr * 60 / (days.length * per) / 5) * 5;
    var wk = [], i;
    for (i = 0; i < W; i++) {
      var f = add(start, 7 * i), mid = add(f, 3), light = a.busy.indexOf(mid.getMonth()) >= 0;
      wk.push({ i: i, from: f, to: add(f, 6), light: light, h: light ? a.hr / 2 : a.hr });
    }
    var fin = W >= 8 ? 2 : 1, avail = W - fin;
    var ch = {}, need = 0;
    ORDER.forEach(function (k) {
      ch[k] = CH[k].map(function (c, j) { return { k: k, j: j, n: c[0], what: c[1], q: c[2], tot: tot(c), pri: c[4], v: c[5], h: c[3] * .8 * WEAK[a.st[k]] * LEVEL[a.lv] }; });
      need += sum(ch[k], function (c) { return c.h; });
    });
    var M = clamp(Math.round(avail * [.24, .28, .4][a.lv]), 1, a.lv === 2 ? 12 : 8);
    var lo = Math.max(1, Math.round(avail * [.42, .3, .12][a.lv])), hi = Math.max(1, Math.round(avail * [.64, .5, .25][a.lv])), L = 0, cap = 0;
    while (L < hi && (L < lo || cap * .85 < need)) cap += wk[L++].h;
    if (L + M > avail) L = Math.max(1, avail - M);
    cap = sum(wk.slice(0, L), function (w) { return w.h; }) * .85;
    var P = avail - L - M, ratio = cap / need, hoursAll = Math.round(sum(wk, function (w) { return w.h; }));
    var pace = ratio >= .9 ? 'calm' : ratio >= .6 ? 'steady' : ratio >= .38 ? 'tight' : 'short';
    if (pace === 'tight' || pace === 'short') ORDER.forEach(function (k) { ch[k].forEach(function (c) { if (c.pri === 0 || (pace === 'short' && c.pri === 1)) { c.brief = true; c.h *= .35; } }); });
    /* hours a week that would make the learning part calm */
    var better = null; [10, 15, 20, 25, 35].some(function (h) { if (h > a.hr && need / .85 / (hi - .5 * wk.slice(0, hi).filter(function (w) { return w.light; }).length) <= h * 1.02) { better = h <= a.hr + 10 ? h : null; return true; } });

    /* Stage weeks: learning */
    var acc = 0, capL = sum(wk.slice(0, L), function (w) { return w.h; }), w8 = {}, seen = {};
    ORDER.forEach(function (k) { w8[k] = sum(ch[k], function (c) { return c.h; }); var s = 0; ch[k].forEach(function (c) { c.a = s / w8[k]; s += c.h; c.b = s / w8[k]; }); });
    for (i = 0; i < L; i++) {
      var w = wk[i], A = acc / capL, B = (acc + w.h) / capL; acc += w.h; w.type = 'learn'; w.ch = {};
      ORDER.forEach(function (k) {
        var m = ch[k].filter(function (c) { var x = (c.a + c.b) / 2; return x >= A && x < B; });
        if (!m.length) m = ch[k].filter(function (c) { return c.a <= (A + B) / 2 && c.b > (A + B) / 2; });
        w.ch[k] = m.map(function (c) { var id = k + c.j, again = !!seen[id]; seen[id] = 1; return { c: c, again: again }; });
      });
      var rep = []; [1, 4].forEach(function (b) { var o = wk[i - b]; if (o && o.ch) ['bio', 'chem'].forEach(function (k) { o.ch[k].forEach(function (x) { if (rep.indexOf(x.c.n) < 0 && !w.ch[k].some(function (y) { return y.c === x.c; })) rep.push(x.c.n); }); }); });
      w.rep = rep.slice(0, 5); w.sets = Math.max(20, Math.round(w.h * 4 / 10) * 10);
      w.check = i && (i + 1) % 4 === 0 && i < L - 1;
      if (!w.light) w.days = learnDays(w);
    }
    function learnDays(w) {
      var n = split(days.length * per - 1, w8), s = {};
      ORDER.forEach(function (k, ki) {
        var list = w.ch[k], c = n[k]; s[k] = [];
        for (var x = 0; x < c; x++) {
          var f = Math.floor(x * list.length / c), t = Math.max(f + 1, Math.floor((x + 1) * list.length / c)), part = list.slice(f, t), same = 0, pos = 0;
          for (var y = 0; y < c; y++) if (Math.floor(y * list.length / c) === f) { if (y < x) pos++; same++; }
          s[k].push({ k: k, t: join(part.map(function (p) { return p.c.n; })), a: part.length > 1 ? (part.length > 2 ? 'Read them one after the other' : 'Read both') + ', then five questions from each.' : say(part[0], pos, same, w.i * 2 + ki, mins) });
        }
      });
      var g = lay(s, days, per); g[g.length - 1].s.push({ k: 'mix', t: w.check ? 'Checkpoint' : 'End of the week', a: w.check ? '30 questions in 50 minutes, from everything you have done so far.' : ['Twenty questions from this week, all subjects mixed.', 'Twenty mixed questions. Then open your mistake notebook.', 'Close the books. Twenty questions, and a look at last week\'s mistakes.'][w.i % 3] });
      return g;
    }
    /* What to do with a chapter in one session: pos-th of same sessions this week */
    function say(o, pos, same, v, mins) {
      var c = o.c, m = NOTE[c.k][c.j], min = sum(c.v, function (x) { return x[2]; }), pick = function (a) { return a[v % a.length]; };
      if (c.brief) return 'Only the summary this time, then ten questions.';
      var long = min > mins * 1.2, watch = long && same > 2 ? 'Start the lecture' + (c.v.length > 1 ? 's' : '') + ' (' + min + ' minutes in all). You finish next time.' : c.v.length > 1 ? 'Watch the lectures, ' + min + ' minutes in all. Take a break between them.' : c.v.length ? 'Watch the lecture with a pen in your hand (' + min + ' minutes).' : pick(['Read the chapter once. Then close it and write down what stayed.', 'Read it slowly and write one question for every page.', 'Read it, then tell it to someone in three minutes.', 'Read it with a pencil and mark the three hardest sentences.']);
      var ask = pick(['Twenty questions. Every mistake goes into the notebook.', 'Fifteen questions against the clock, then correct them slowly.', 'Twenty questions. You are done when you know why each wrong one was wrong.']);
      if (o.again) return same === 1 ? 'Say it once from memory. Then ten new questions.' : pos === 0 ? 'Start without the book. What do you still know from last week?' : pos === same - 1 ? ask : m[0];
      if (same === 1) return (c.v.length ? 'Watch the lecture' + (c.v.length > 1 ? 's' : '') + ' (' + min + ' minutes). ' : c.k === 'logic' ? '' : 'Read the chapter. ') + m[0];
      return pos === 0 ? watch : pos === same - 1 ? ask : pos === 1 ? (long && same > 2 ? 'Finish the lecture. Then: ' + m[0].charAt(0).toLowerCase() + m[0].slice(1) : m[0]) : 'Go back to the part you could not do last time, and only to that.';
    }
    /* Practice weeks */
    var rank = {}, at = {}, per2 = a.hr >= 20 ? { bio: 4, chem: 3, phys: 2, math: 2, logic: 2 } : { bio: 3, chem: 2, phys: 1, math: 1, logic: 1 };
    ORDER.forEach(function (k) { at[k] = 0; rank[k] = ch[k].slice().sort(function (x, y) { return (y.tot + y.pri) - (x.tot + x.pri); }); });
    var papers = [];
    for (i = L; i < L + P; i++) {
      w = wk[i]; w.type = 'drill'; w.ch = {}; w.sets = Math.round(w.h * 7 / 10) * 10;
      ORDER.forEach(function (k) { w.ch[k] = []; for (var x = 0; x < per2[k]; x++) w.ch[k].push({ c: rank[k][at[k]++ % rank[k].length] }); });
      var lastP = i === L + P - 1; w.note = DRILL[(i - L) % DRILL.length]; w.paper = lastP ? 'Ministry paper 2023' : (i - L) % 2 ? 'Half a paper: 30 questions in 50 minutes' : null;
      if (lastP) papers.push({ w: i, n: 'Ministry paper 2023', real: 1 });
      if (!w.light) w.days = drillDays(w);
    }
    function drillDays(w) {
      var n = split(days.length * per - (w.paper ? 1 : 0), w8), s = {};
      ORDER.forEach(function (k, ki) { s[k] = []; for (var x = 0; x < n[k]; x++) { var c = w.ch[k][x % w.ch[k].length].c; s[k].push({ k: k, t: c.n, a: x < w.ch[k].length ? ['Twenty questions in thirty minutes, then correct them.', 'A set of twenty. Circle the ones you only guessed.', 'Twenty questions, a few of them from last week\'s chapters.', 'Fifteen questions, and write one line about every mistake.', 'Two sets of ten with a break. Was the second one better?'][(w.i + x + ki * 2) % 5] : ['Only the ones you got wrong. Cover your old answer.', 'No questions today. ' + NOTE[k][c.j][0], 'Ten new ones. If two or more are wrong, read the summary again.'][(w.i + x + ki) % 3] }); } });
      var g = lay(s, days, per); if (w.paper) g[g.length - 1].s.push({ k: 'mix', t: w.paper, a: /^Min/.test(w.paper) ? 'The whole paper: 100 minutes, phone in another room.' : 'All subjects mixed. Correct them the same day.' });
      return g;
    }
    /* Full papers */
    var two = a.hr >= 20, slots = [];
    for (i = L + P; i < avail; i++) { if (two && i >= avail - 3 && !wk[i].light) slots.push([i, 2]); slots.push([i, days[days.length - 1]]); }
    if (!P) { slots[0].name = 'Ministry paper 2023'; }
    var free = slots.filter(function (s) { return !s.name; });
    if (free.length) free[0].name = 'Ministry paper 2024'; if (free.length > 2) free[Math.floor(free.length / 2)].name = 'Ministry paper 2025'; else if (free.length === 2) free[1].name = 'Ministry paper 2025';
    var num = 0; slots.forEach(function (s) { var real = !!s.name; if (!real) s.name = 'Full mock ' + (++num); papers.push({ w: s[0], d: s[1], n: s.name, real: real }); });
    papers.push({ w: W - fin, n: 'Ministry paper 2026', real: 1, last: 1 });
    for (i = L + P; i < avail; i++) {
      w = wk[i]; w.type = 'paper'; w.note = PAPER[(i - L - P) % PAPER.length]; w.papers = slots.filter(function (s) { return s[0] === i; }); w.sets = 60 * w.papers.length + Math.round(w.h * 2 / 10) * 10;
      if (!w.light) w.days = paperDays(w);
    }
    function paperDays(w) {
      var weak = ORDER.slice(0, 4).sort(function (x, y) { return a.st[x] - a.st[y] || SUB[y].q - SUB[x].q; }), g = days.map(function (d) { return { d: d, s: [] }; }), n = 0;
      g[0].s.push({ k: 'mix', t: 'Your last paper', a: 'Go through every wrong and every blank answer, and write down why.' });
      w.papers.forEach(function (p) { var t = g.filter(function (x) { return x.d === p[1]; })[0] || g[g.length - 1]; t.full = 1; t.s = [{ k: 'mix', t: p.name, a: '100 minutes, at the hour of the real exam. No pause.' }]; });
      var seq = [weak[0], 'bio', 'chem', weak[1], 'logic', 'bio', 'chem', 'phys', 'math'], cnt = {};
      g.forEach(function (x, y) {
        if (x.full) return; while (x.s.length < Math.min(per, 3)) {
          if (y === g.length - 2 && x.s.length === 0) { x.s.push({ k: 'mix', t: 'Mistake list', a: 'The questions you got wrong in the last two weeks, once more.' }); continue; }
          var k = seq[n++ % seq.length]; if (x.s.some(function (z) { return z.k === k; })) k = seq[n++ % seq.length];
          cnt[k] = (cnt[k] || 0) + 1; x.s.push({ k: k, t: SUB[k].n, a: cnt[k] === 1 ? 'The chapter that cost you most marks. Summary first, then fifteen questions.' : 'The next weakest chapter. Twenty questions against the clock.' });
        }
      });
      return g;
    }
    /* Last weeks */
    for (i = avail; i < W; i++) {
      w = wk[i]; w.type = 'last'; w.light = false; w.final = i === W - 1; w.sets = i === W - 1 ? 40 : 60;
      w.note = w.final ? 'Nothing new this week. When the Ministry publishes the date, move this week so that it ends on the exam day. If that gives you extra weeks, fill them with full papers.' : 'Short days are right now, not lazy. You repeat what you know, and you sit the newest real paper as a dress rehearsal.';
      w.days = i < W - 1 ? [
        { d: 0, s: [{ k: 'bio', t: 'Biology', a: 'Cells, energy, genes. Summaries and your mistake notebook.' }, { k: 'chem', t: 'Chemistry', a: 'Acids and bases, redox, gases. Ten short questions each.' }] },
        { d: 1, s: [{ k: 'phys', t: 'Physics', a: 'Write the formula sheet from memory, then check it.' }, { k: 'math', t: 'Maths', a: 'Inequalities, logs, coordinates. Three problems each.' }] },
        { d: 2, s: [{ k: 'mix', t: 'Ministry paper 2026', a: 'Same hour as the exam, same breakfast, no pause.' }] },
        { d: 3, s: [{ k: 'mix', t: 'The same paper again', a: 'Correct it slowly and note the five topics that still cost you marks.' }] },
        { d: 4, s: [{ k: 'mix', t: 'Your five topics', a: 'The first three: summary, then a few questions.' }] },
        { d: 5, s: [{ k: 'mix', t: 'Your five topics', a: 'The last two.' }, { k: 'logic', t: 'Reading', a: 'Two short texts, two minutes each.' }] }] : [
        { d: 0, s: [{ k: 'bio', t: 'Biology', a: 'Draw respiration, replication, translation and meiosis from memory.' }] },
        { d: 1, s: [{ k: 'chem', t: 'Chemistry', a: 'Names, functional groups, redox. Only the cards.' }, { k: 'phys', t: 'Physics', a: 'The formula sheet, once.' }] },
        { d: 2, s: [{ k: 'mix', t: 'Mistake notebook', a: 'Read it one last time. After today, nothing new.' }] },
        { d: 3, s: [{ k: 'mix', t: 'Papers and route', a: 'Registration receipt, ID, and how long the way to the test centre takes.' }] },
        { d: 4, s: [{ k: 'mix', t: 'One easy hour', a: 'The summaries you like best. Then sleep.' }] },
        { d: 5, s: [{ k: 'mix', t: 'Rest', a: 'A walk, normal food, early to bed.' }] }];
    }

    var stages = [], half = L >= 6 ? Math.ceil(L / 2) : 0;
    function st(key, t, goal, done, f, n) { if (n > 0) stages.push({ key: key, t: t, goal: goal, done: done, f: f, n: n, h: Math.round(sum(wk.slice(f, f + n), function (w) { return w.h; })) }); }
    if (a.lv === 2) st('gaps', 'Find the gaps', 'Test yourself on every chapter first. Study only the ones that fail the test.', 'every chapter has had at least 15 questions, and you know which ones are below 60%.', 0, L);
    else if (half) {
      st('base', 'Build the base', a.lv ? 'Go back over the first half of the syllabus in the right order, and close what you skipped the first time.' : 'Learn the first half of the syllabus in the right order. Cells and energy first, because everything else in Biology stands on them.', 'you get 60% or more in 20 mixed questions from the chapters you finished.', 0, half);
      st('finish', 'Finish the syllabus', 'The second half: genes, the human body, reactions, electricity. The old chapters come back every week, so you do not lose them.', 'every chapter is ticked and your checkpoint is at 60% or more.', half, L - half);
    } else st('base', 'Learn what counts most', 'One pass through the syllabus. The chapters that gave the most questions get the most hours.', 'you get 60% or more in 20 mixed questions from the chapters you finished.', 0, L);
    st('drill', 'Turn knowledge into marks', 'No new chapters. You answer timed sets, and the chapters that gave the most questions come first.', 'your timed sets are at 70% in Biology and Chemistry.', L, P);
    st('paper', 'Sit full papers', 'One full paper a week under exam conditions' + (two ? ', two in the last weeks' : '') + '. The days between the papers repair what the last one showed.', 'your average over the last three papers is at your target score.', L + P, M);
    st('last', fin === 2 ? 'The last two weeks' : 'The last week', 'Less every day. You repeat what you know and arrive rested.', 'the exam is in front of you.', avail, fin);

    var goal = target(a.uni, a.ap);
    return { a: a, W: W, year: year, start: start, ready: ready, hours: hoursAll, need: Math.round(need), ratio: ratio, pace: pace, better: better, wk: wk, stages: stages, papers: papers, goal: goal, need2: rights(goal.T, a.st), mins: mins, per: per, days: days, ch: ch, L: L, P: P, M: M };
  }

  /* Target score: the higher of the last two cut-offs plus 3 points, as in the cut-offs guide */
  function target(u, ap) {
    var x = UNI[u];
    if (x && ap === 'eu' && x[4]) return { T: Math.round(x[4] + 3), cut: x[4], uni: x[0], city: x[1] };
    if (x && ap !== 'eu' && x[3]) return { T: Math.round(Math.max(x[2] || 0, x[3]) + 3), cut: x[3], cut25: x[2], uni: x[0], city: x[1] };
    var T = ap === 'eu' ? 72 : 76, col = ap === 'eu' ? 4 : 3, all = Object.keys(UNI).filter(function (k) { return UNI[k][col]; });
    return { T: T, open: all.filter(function (k) { return UNI[k][col] <= T; }).length, all: all.length };
  }
  function rights(T, st) {
    var W = 4, R; for (; W >= 0; W--) { R = Math.ceil((T + .4 * W) / 1.5 - 1e-9); if (R + W <= 60) break; } W = Math.max(0, W); R = Math.min(60, R);
    var miss = 60 - R, q = { bio: 23, chem: 15, pm: 13, logic: 9 }, w = { bio: 23 * .85 * WEAK[st.bio], chem: 15 * WEAK[st.chem], pm: 13 * 1.35 * (WEAK[st.phys] + WEAK[st.math]) / 2, logic: 9 * 1.3 * WEAK[st.logic] }, m = { bio: 0, chem: 0, pm: 0, logic: 0 };
    var s = w.bio + w.chem + w.pm + w.logic;
    for (var i = 0; i < miss; i++) { var b = Object.keys(q).reduce(function (a, k) { return w[k] / s * miss - m[k] > w[a] / s * miss - m[a] ? k : a; }); m[b]++; }
    return { R: R, W: W, B: 60 - R - W, by: { bio: 23 - m.bio, chem: 15 - m.chem, pm: 13 - m.pm, logic: 9 - m.logic } };
  }

  /* Papers and applications. [from month, short date, station name, title, text, guide, ics date] */
  function admin(p) {
    var y = p.year, a = p.a, u = a.uni, eu = a.ap === 'eu', dsu = DSU[u], out = [];
    function s(o) { if (o.end && a.start > o.end) { o.m = 'Now, if you have not done it'; o.md = 'now'; o.d = a.start; } out.push(o); }
    if (!eu) {
      s({ m: 'Now to February', md: 'now', map: 'Diploma, passport', t: 'Check two things that can stop everything', x: 'You need a school diploma after at least 12 years of schooling, and a passport that will still be valid next autumn. If your school system has 11 years, write to the university now and ask what they accept.', d: day(y, 0, 20), end: day(y, 2, 1) });
      s({ m: 'February to April', md: 'Feb to Apr', map: 'English certificate', t: 'Book an English test, level B2', x: 'Several universities ask for a B2 certificate during pre-enrolment or enrolment. Read which tests your university accepts before you pay for one.', d: day(y, 1, 15), end: day(y, 4, 1) });
      s({ m: 'March to June', md: 'Mar to Jun', map: 'Translated papers', t: 'Prepare the diploma and the income papers', x: 'Diploma: Italian translation, plus a CIMEA statement or a Declaration of Value, whichever your university wants. Income: last year\'s family income papers, legalised and translated, for the scholarship. They often take two to four months, so start early.', g: ['isee-parificato', 'How the income papers work'], d: day(y, 2, 1), end: day(y, 6, 1) });
      s({ m: 'From May', md: 'from May', map: 'Pre-enrol at one university', key: 1, t: 'Pre-enrol on Universitaly, as early as you can', x: 'You can choose only one university. Since 2026 a university may approve only as many pre-enrolments as its places for foreign students plus 20%, and then the portal closes. Late applicants can lose their place in the queue before the exam. ' + (PRE[u] ? 'In 2026 the deadline at ' + UNI[u][0] + ' was ' + PRE[u] + '.' : 'In 2026 the deadlines ran from 30 June (La Sapienza) to 11 September (Turin). ' + (UNI[u] ? 'Ask ' + UNI[u][0] + ' for its 2027 date in May.' : 'Check the date of your university in May.')), g: ['imat-universities-compared', 'Compare the universities'], d: day(y, 4, 3) });
    } else {
      s({ m: 'January to March', md: 'Jan to Mar', map: 'Look at universities', t: 'Make your list of universities', x: 'EU candidates rank several universities in order of preference, so you do not have to bet on one. Put them in the order you really want. A safe choice at the end costs you nothing.', g: ['imat-universities-compared', 'Compare the universities'], d: day(y, 0, 20), end: day(y, 2, 1) });
      s({ m: 'March to June', md: 'Mar to Jun', map: 'Income papers (ISEE)', t: 'Prepare the income papers', x: 'The scholarship depends on your ISEE. If your family earns outside Italy you need the ISEE parificato, with translated papers, and that often takes two to four months.', g: ['isee-parificato', 'How the income papers work'], d: day(y, 2, 1), end: day(y, 6, 1) });
    }
    s({ m: 'June to September', md: 'Jun to Sep', map: 'Scholarship', key: 1, t: 'Apply for the regional scholarship (DSU)', x: 'Most regions close the application before the exam results are out, and many before the exam. ' + (dsu ? 'In 2026 the region of ' + dsu[0] + ' closed on ' + dsu[1] + '.' : 'In 2026 the deadlines ran from 22 July (Lazio) to 30 September.') + ' Look for the new call in June' + (eu ? '.' : ' and check whether you can apply before you are enrolled.'), g: ['scholarship-agencies-by-city', 'Which agency belongs to which city'], d: day(y, 5, 10) });
    s({ m: 'Early August', t: 'Read the Ministry\'s decree', x: 'It fixes the exam date, the places and the rules for ' + y + '. In 2026 it came out on 6 August. When it is out, move the last two weeks of your plan so that they end on the exam day.', d: day(y, 7, 6) });
    s({ m: 'Late August to early September', md: 'late Aug', map: 'Register for the IMAT', key: 1, t: 'Register for the IMAT on Universitaly', x: 'The window is short: in 2026 it was 26 August to 9 September, 15:00 Italian time. Pay the fee the same day and save the receipt.' + (eu ? ' Your list of universities is fixed when the window closes.' : ''), d: day(y, 7, 26) });
    s({ m: 'September', map: '', exam: 1, t: 'Sit the IMAT', x: '60 questions in 100 minutes. The date for ' + y + ' is not official yet. The last three were 17 September 2024, 17 September 2025 and 29 September 2026.', g: ['imat-scoring-strategy', 'When to guess and when to leave blank'], d: day(y, 8, 14) });
    if (!eu) {
      s({ m: 'October', t: 'Results and enrolment', x: 'Each university publishes its own list for non-EU candidates. The time to enrol can be less than a week: Milano-Bicocca gave six days in 2026. Look at the page every day.', g: ['non-eu-application-timeline', 'The full non-EU timeline'], d: day(y, 9, 8) });
      s({ m: y === 2027 ? 'By 31 October 2027' : 'October to November', key: 1, t: 'Apply for the study visa', x: y === 2027 ? 'The Ministry has already set the last day for visa applications for this intake: 31 October 2027, one month earlier than in 2026. The 2026 lists came out only at the end of October, so your papers must be ready before the results. A separate notice for Medicine may change the details.' : 'Have every paper ready before the results, because the time between the list and the visa deadline is very short.', d: day(y, 9, 1) });
      s({ m: 'After you arrive', t: 'Ask for your residence permit', x: 'You have 8 working days after you enter Italy. You start at a post office, and the receipt counts as your permit until the card is ready.', d: null });
    } else s({ m: 'October to November', t: 'Follow the national ranking', x: 'In 2026 the ranking came on 26 October and the first new round on 3 November. Places keep moving, so check every update and confirm on time. You need at least 20 points to be ranked.', g: ['eu-vs-non-eu-admissions', 'How the EU ranking works'], d: day(y, 9, 26) });
    return out;
  }

  function code(a) {
    var s = a.start; return ['rm2=' + a.ap, s.getFullYear() * 10000 + (s.getMonth() + 1) * 100 + s.getDate(), a.hr, a.lv, ORDER.map(function (k) { return a.st[k]; }).join(''), a.busy.length ? a.busy.map(function (m) { return m + 1; }).join('-') : 0, a.uni || 'x', encodeURIComponent(a.country || '')].join('.');
  }
  function decode(h, now) {
    var m = h.match(/^#?rm2=(eu|non_eu)\.(\d{8})\.(6|10|15|20|25|35)\.([012])\.([012]{5})\.([\d-]+)\.([a-z]+)\.(.*)$/), st = {}, c = '';
    function country(x) { try { return decodeURIComponent(x); } catch (e) { return ''; } }
    if (m) {
      ORDER.forEach(function (k, i) { st[k] = +m[5][i]; });
      var d = day(+m[2].slice(0, 4), +m[2].slice(4, 6) - 1, +m[2].slice(6)); if (isNaN(d)) return null;
      return { ap: m[1], start: monday(d), hr: +m[3], lv: +m[4], st: st, busy: m[6] === '0' ? [] : m[6].split('-').map(function (x) { return x - 1; }).filter(function (x) { return x >= 0 && x < 12; }), uni: UNI[m[7]] ? m[7] : '', country: country(m[8]) };
    }
    m = h.match(/^#?rm=([a-z_]+)\.(\d+)\.(\d+)\.(\d)\.([a-z]+)\.(.*)$/); if (!m) return null;           /* links from the first version */
    ORDER.forEach(function (k) { st[k] = m[5] === k || (m[5] === 'phys' && k === 'math') ? 0 : 1; });
    return { ap: m[1] === 'eu' ? 'eu' : 'non_eu', start: monday(now), hr: PER[m[3]] ? +m[3] : 15, lv: Math.min(2, +m[4]), st: st, busy: [], uni: '', country: country(m[6]) };
  }
  return { SUB: SUB, ORDER: ORDER, CH: CH, NOTE: NOTE, join: join, UNI: UNI, MON: MON, MONTH: MONTH, DAY: DAY, build: build, admin: admin, code: code, decode: decode, monday: monday, add: add, diff: diff, fmt: fmt, day: day, examYear: examYear, readyFor: readyFor, tot: tot };
})();
if (typeof module !== 'undefined') module.exports = RM;

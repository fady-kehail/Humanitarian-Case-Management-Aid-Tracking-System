export const SCORING_WEIGHTS = {
  INCOME: {
    ZERO: 30,
    LOW: 25,    // $1-$100
    MEDIUM: 15, // $101-$300
    HIGH: 8,   // $301-$500
    MAX: 0,     // $500+
  },
  HOUSEHOLD_SIZE: {
    SMALL: 5,   // 1-2
    MEDIUM: 10, // 3-4
    LARGE: 15,  // 5-7
    EXTREME: 20, // 8+
  },
  DISABILITY: {
    NONE: 0,
    SENSORY: 10, // hearing/visual
    SEVERE: 20,  // physical/mental
  },
  DISPLACEMENT: {
    NOT_DISPLACED: 0,
    DISPLACED: 20,
  },
  HOUSING: {
    OWNED: 0,
    RENTED: 3,
    SHELTER: 7,
    STREET: 10,
    DISPLACED: 10,
  }
};

export const PRIORITY_THRESHOLDS = {
  HIGH: 70,
  MEDIUM: 40,
};

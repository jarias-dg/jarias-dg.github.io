const cluesData = {
    //The player must travel to the US or France for clues
    "mainpage": {
        harbour: [
            { text: "There was a woman who left", type: "helpful" }
        ],
        livingComplex: [
            { text: "I have no idea what you're talking about", type: "misleading" }
        ],
        market: [
            { text: "I caught sight of someone carrying mail with a stamp with red, white and blue flag.", type: "helpful" }
        ]
    },
    //next map - player must travel to india or Dutch East Indie to get the clues
    //clues: Chess andd French Accent
    "britishcanada": {
        harbour: [
            { text: "The person mentioned maple leaves.", type: "misleading" }
        ],
        livingComplex: [
            { text: "Neighbors thought they all liked cassoulet.", type: "misleading" }
        ],
        market: [
            { text: "They thought they were average height.", type: "misleading" }
        ]
    },
    "france": {//locaiton of clues
        harbour: [
            { text: "There was one of your description who was carrying a chessboard.", type: "helpful" }
        ],
        livingComplex: [
            { text: "Many saw a hooded figure with a dress but weren’t sure.", type: "misleading" }
        ],
        market: [
            { text: "I saw them carrying a currency called rupees?", type: "helpful" }

        ]
    },
    "italy":{
        harbour:[
            { text: "Many saw a hooded figure witha dress but weren’t sure.", type: "misleading" }
        ],
        livingComplex: [
            {text:"Many were walking during the day", type:"helpful"}
        ],
        market: [
            {text:"Why does everyone have long hair", type:"helpful"}
        ]
    },
    "morroco":{
        harbour:[
            {text:"The day was nice and beautifully bright", type:"misleading"}
        ],
        livingComplex: [
            {text:"A painting event is being held", type:"helpful"}
        ],
        market: [
            {text:"Many caught a small glimpse, unsure", type:"misleading"}
        ]
    },
    "usa": {//location of clues
        harbour: [
            { text: "All I heard was a question if there was any ship to the east indies", type: "helpful" }
        ],
        livingComplex: [
            { text: "Their French accent stood out among everyone's voices.", type: "helpful" }
        ],
        market: [
            { text: "They admired jewelry stalls.", type: "misleading" }
        ]
    },
    //next map - Germany and mongolia
    //clues: Cassoulet and Carriage
    "dutcheastindie": {
        harbour: [
            { text: "I did see them with a red, black, and yellow stamp on their suitcase.", type: "misleading" }
        ],
        livingComplex: [
            { text: "Neighbors thought they liked cassoulet.", type: "helpful" }
        ],
        market: [
            { text: "We are admired for our fabrics.", type: "misleading" }
        ]
    },
    "ethiopia": {
        harbour: [
            { text: "Maybe go elsewhere", type: "helpful" }
        ],
        livingComplex: [
            { text: "We're just going about our day?", type: "misleading" }
        ],
        market: [
            { text: "We are admired for our fabrics.", type: "misleading" }
        ]
    },
    "india": {
        harbour: [
            { text: "Someone of your description asked for a carriage.", type: "helpful" }
        ],
        livingComplex: [
            { text: "I would know if there was a white person", type: "misleading" }
        ],
        market: [
            { text: "I caught sight of them carrying a flag with two red and one blue stripe.. and a yellow symbol in the left stripe?", type: "helpful" }
        ]
    },
    "qingdynasty": {
        harbour: [
            { text: "The dock was far too full today", type: "misleading" },
        ],
        livingComplex: [
            { text: "I am unsure... maybe a sheep stole it", type: "misleading" },
        ],
        market: [
            { text: "Many admired my beautiful, gorgeous, breath-taking, porcelain pieces.", type: "misleading" }
        ]
    },
    "vietnam": {
        harbour: [
            { text: "Someone stole something?.. A DIAMOND NECKLACE?.. Never seen it", type: "misleading" },
        ],
        livingComplex: [
            { text: "No need to thank me friend! You might as well die! HAHA", type: "helpful" },
        ],
        market: [
            { text:"Not a single person understands what you're describing", type:"misleading"}
        ]
    },

    //next map - argentina and peru
    //clues: hazel eyes
    "china": {
        harbour: [
            { text: "Someone stole something?.. A DIAMOND NECKLACE?.. Never seen it", type: "misleading" },
        ],
        livingComplex: [
            { text: "No need to thank me friend! You might as well die! HAHA", type: "helpful" },
        ],
        market: [
            { text:"Not a single person understands what you're describing", type:"misleading"}
        ]
    },
    "georgia": {
        harbour: [
            { text: "The person mentioned maple leaves.", type: "misleading" }
        ],
        livingComplex: [
            { text: "Neighbors thought they all liked cassoulet.", type: "misleading" }
        ],
        market: [
            { text: "They thought they were average height.", type: "misleading" }
        ]
    },

    "germany": { //location of clues
        harbour: [
            { text: "All I could remember was their hazel eyes.", type: "helpful" },
        ],
        livingComplex: [
            { text: "They played chess with soldiers.", type: "helpful" },
        ],
        market: [
            { text: "They admired carved wooden toys.", type: "misleading" }
        ]
    },

    "mongolia": {//location of clues
        harbour: [
            { text: "I'm not a player, I'm a puppeteer.", type: "helpful" },
        ],
        livingComplex: [
            { text: "Ugh, I envied their hazel eyes", type: "misleading" },        
        ],
        market: [
            { text: "She bought spices but spoke French.", type: "helpful" },
        ]
    },

    "russia": {
        harbour: [
            { text: "Someone stole something?.. A DIAMOND NECKLACE?.. Never seen it", type: "misleading" },
        ],
        livingComplex: [
            { text: "No need to thank me friend! You might as well die! HAHA", type: "helpful" },
        ],
        market: [
            { text:"Not a single person understands what you're describing", type:"misleading"}
        ]
    },

    //next map - Peru n brazil
    //clues: blonde hair
    "argentina": { //location of clues
        harbour: [
            { text: "I have talked to one too many men and women today, sorry, I'm no help", type: "misleading" }
        ],
        livingComplex: [
            { text: "I cooked cassoulete for someone like that, I'm not confident unfortunately.", type: "misleading" }
        ],
        market: [
            { text: "One too many admired the blonde hair they had.", type: "helpful" },
        ]
    },

    "brazil": {
        harbour:[
            {text:"The day was nice and beautifully bright", type:"misleading"}
        ],
        livingComplex: [
            {text:"A painting event is being held", type:"helpful"}
        ],
        market: [
            {text:"Many heard a small glimpse of their.... french accent? Unsure", type:"misleading"}
        ]
    },

    "colombia": {
        harbour: [
            { text: "Someone stole something?.. A DIAMOND NECKLACE?.. Never seen it", type: "misleading" },
        ],
        livingComplex: [
            { text: "No need to thank me friend! You might as well die! HAHA", type: "helpful" },
        ],
        market: [
            { text:"Not a single person understands what you're describing", type:"misleading"}
        ]
    },

   "mexico": {
        harbour: [
            { text: "The dock was far too full today", type: "misleading" },
        ],
        livingComplex: [
            { text: "I am unsure... maybe a sheep stole it", type: "misleading" },
        ],
        market: [
            { text: "Many admired my beautiful, gorgeous, breath-taking, porcelain pieces.", type: "misleading" }
        ]
    },

    "peru": {//locaiton of clues
        harbour: [
            { text: "A blonde person of your description was seen boarding.", type: "helpful" },
        ],
        livingComplex: [
            { text: "Ruthlessness is mercy upon ourselves!", type: "misleading" },
        ],
        market: [
            { text: "A grand carriage was seen through central?", type: "helpful" },
        ]
    }
};

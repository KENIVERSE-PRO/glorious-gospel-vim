export const categories = [
    "Praise",
    "Grace",
    "Faith",
    "Comfort",
    "Worship",
    "Christmas",
    "Easter"
];

export const hymns = [
    // =========================================================================
    // 👇 INSERT YOUR HYMNS HERE 👇
    // Simply copy the format below and paste it as a new block to add a new hymn.
    // =========================================================================
    /*
    {
        id: "unique-hymn-id",     // Must be unique for each hymn
        title: "Your Hymn Title", // The title of the hymn
        author: "Author Name",
        category: "Praise",       // Tip: Ensure it matches an item from the 'categories' array above!
        lyrics: `Your Lyrics Line 1
Line 2
Line 3`,
        audioUrl: "https://url-to-audio.mp3", // Link to audio (Optional: leave empty if none)
        popular: false            // Set to true to feature this hymn on the Home page top section!
    },
    */
    {
        id: "hymn-1",
        title: "Amazing Grace",
        author: "John Newton",
        category: "Grace",
        lyrics: `Amazing grace! How sweet the sound
That saved a wretch like me!
I once was lost, but now am found;
Was blind, but now I see.

'Twas grace that taught my heart to fear,
And grace my fears relieved;
How precious did that grace appear
The hour I first believed.

Through many dangers, toils, and snares,
I have already come;
'Tis grace hath brought me safe thus far,
And grace will lead me home.

When we've been there ten thousand years,
Bright shining as the sun,
We've no less days to sing God's praise
Than when we'd first begun.`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        popular: true
    },
    {
        id: "hymn-2",
        title: "How Great Thou Art",
        author: "Carl Boberg",
        category: "Praise",
        lyrics: `O Lord my God, When I in awesome wonder,
Consider all the worlds Thy Hands have made;
I see the stars, I hear the rolling thunder,
Thy power throughout the universe displayed.

Then sings my soul, My Saviour God, to Thee,
How great Thou art, How great Thou art.
Then sings my soul, My Saviour God, to Thee,
How great Thou art, How great Thou art!

When through the woods, and forest glades I wander,
And hear the birds sing sweetly in the trees.
When I look down, from lofty mountain grandeur
And see the brook, and feel the gentle breeze.`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        popular: true
    },
    {
        id: "hymn-3",
        title: "It Is Well With My Soul",
        author: "Horatio Spafford",
        category: "Comfort",
        lyrics: `When peace, like a river, attendeth my way,
When sorrows like sea billows roll;
Whatever my lot, Thou has taught me to say,
It is well, it is well, with my soul.

It is well, with my soul,
It is well, with my soul,
It is well, it is well, with my soul.

Though Satan should buffet, though trials should come,
Let this blest assurance control,
That Christ has regarded my helpless estate,
And hath shed His own blood for my soul.`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        popular: false
    },
    {
        id: "hymn-4",
        title: "Great Is Thy Faithfulness",
        author: "Thomas Chisholm",
        category: "Faith",
        lyrics: `Great is Thy faithfulness, O God my Father,
There is no shadow of turning with Thee;
Thou changest not, Thy compassions, they fail not
As Thou hast been Thou forever wilt be.

Great is Thy faithfulness! Great is Thy faithfulness!
Morning by morning new mercies I see;
All I have needed Thy hand hath provided
Great is Thy faithfulness, Lord, unto me!

Pardon for sin and a peace that endureth,
Thine own dear presence to cheer and to guide;
Strength for today and bright hope for tomorrow,
Blessings all mine, with ten thousand beside!`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        popular: true
    },
    {
        id: "hymn-5",
        title: "Holy, Holy, Holy",
        author: "Reginald Heber",
        category: "Worship",
        lyrics: `Holy, holy, holy! Lord God Almighty!
Morning by morning our song shall rise to Thee;
Holy, holy, holy, merciful and mighty!
God in three Persons, blessed Trinity!

Holy, holy, holy! All the saints adore Thee,
Casting down their golden crowns around the glassy sea;
Cherubim and seraphim falling down before Thee,
Who was, and is, and evermore shall be.`,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        popular: true
    }
];

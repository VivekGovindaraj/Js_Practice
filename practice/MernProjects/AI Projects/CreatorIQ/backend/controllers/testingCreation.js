import User from "../models/User.js";
import SocialAccount from "../models/SocialAccounts.js";
import Content from "../models/Content.js";
import Analytics from "../models/Analytics.js";
  

const createTestData = async () => {

       
     let user;
     let socialAccount;
    let content;
         // 1. Create User
        user = await User.create({
            name: "Creator Test",
            email: "creator-test@example.com",
            password: "temporary-test-password"
        });

        console.log("User created:", user._id);

        // 2. Create Social Account
        socialAccount = await SocialAccount.create({
            userId: user._id,
            platform: "youtube",
            platformAccountId: "YT_TEST_001",
            accountName: "Creator Test Channel",
            userName: "creator_test"
        });

        console.log("Social account created:", socialAccount._id);

        // 3. Create Content
        content = await Content.create({
            userId: user._id,
            socialAccountId: socialAccount._id,
            platform: "youtube",
            platformContentId: "VIDEO_TEST_001",
            contentType: "short",
            title: "My First Test Short",
            description: "Testing CreatorIQ database relationships"
        });

        console.log("Content created:", content._id);

        // 4. Create Analytics
        const analytics = await Analytics.create({
            userId: user._id,
            socialAccountId: socialAccount._id,
            contentId: content._id,
            views: 1000,
            likes: 100,
            comments: 20,
            recordedAt: new Date()
        });

        console.log("Analytics created:", analytics._id);

    const analytics1 = await Analytics.findOne()
    .populate("userId")
    .populate("socialAccountId")
    .populate("contentId");

console.log(analytics1);

const analytics2 = await Analytics.findOne()
    .populate("userId", "name email")
    .populate("socialAccountId", "platform accountName")
    .populate("contentId", "title contentType platform");



const analytics3 = await Analytics.findOne()
    .populate({
        path: "contentId",
        select: "title contentType platform",
        populate: {
            path: "socialAccountId",
            select: "platform accountName"
        }
    });
  console.log(analytics3);


const analytics4 = await Analytics.aggregate([
    {
        $lookup: {
            from: "contents",
            localField: "contentId",
            foreignField: "_id",
            as: "content"
        }
    },
    {
        $unwind: "$content"
    },
    {
        $project: {
            views: 1,
            likes: 1,
            comments: 1,
            "content.title": 1,
            "content.contentType": 1,
            "content.platform": 1
        }
    }
]);

console.log(analytics4);
}
export default createTestData;
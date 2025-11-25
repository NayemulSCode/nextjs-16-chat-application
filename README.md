Client → Request পাঠায় (GET/POST) -browser

Server → Response পাঠায় -

Connection বন্ধ ❌

["abc123","3RqHAysziCvocxCEAAAf",]

typingUsers array list:
typingUsers = ["abc123"]

localReactions jeta UI তে দেখানোর জন্য পুরো reaction list er object
{
"❤️": ["user1", "user2"],
"😂": ["user3"]
}

userReactions jeta এই message-এ বর্তমান user কোন emoji react করেছে sei object
{ "👍": ["user1", "user2"], "❤️": ["user3","user4"] }

Server থেকে আসা event এ nomuna:

{ messageId: "msg1", emoji: "👍", action: "add", userId: "user4" }
{
postId: "...",
emoji: "❤️",
action: "add" | "remove",
userId: "...socket.id"
}

<!-- connected user objects -->

3RqHAysziCvocxCEAAAf:{
id: 3RqHAysziCvocxCEAAAf,
connectedAt:43243242374
}

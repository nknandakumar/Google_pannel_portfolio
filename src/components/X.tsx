"use client";

import { useEffect, useState } from "react";
import { Tweet } from "react-tweet";

interface TweetData {
  id: string;
}

export default function X() {
  const [tweets, setTweets] = useState<TweetData[]>([]);

  useEffect(() => {
    const fetchTweets = async () => {
      const res = await fetch("/api/tweets");
      const data = await res.json();
      setTweets(data.data || []);
    };
    fetchTweets();
  }, []);

  return (
    <div className="flex flex-col gap-6 p-4 items-center">
      {tweets.length > 0 ? (
        tweets.map((tweet) => <Tweet key={tweet.id} id={tweet.id} />)
      ) : (
        <p className="text-gray-500">No tweets available</p>
      )}
    </div>
  );
}

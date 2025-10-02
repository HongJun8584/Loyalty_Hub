import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { Outlet, Content, TemplateConfig } from "@shared/types";

export async function initializeFirestore() {
  try {
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Initialization timeout")), 5000)
    );
    
    const initialize = async () => {
      const outletRef = doc(db, "outlets", "default");
      const outletDoc = await getDoc(outletRef);
      
      if (!outletDoc.exists()) {
        const defaultOutlet: Outlet = {
          id: "default",
          name: "Coffee Rewards",
          logoUrl: undefined,
          accentColor: "#6366f1",
          timezone: "America/New_York",
          templateId: "classic",
          templateConfig: {
            toggles: {
              tasks: true,
              news: true,
              events: false,
              ads: false,
              video: false
            },
            blocks: []
          },
          loyaltySettings: {
            stampsRequired: 10,
            consumeOnRedeem: true,
            welcomeBonus: {
              stamps: 0,
              points: 0
            }
          }
        };

        await setDoc(outletRef, defaultOutlet);
        console.log("✅ Created default outlet");
      }

      const contentRef = doc(db, "content", "default");
      const contentDoc = await getDoc(contentRef);
      
      if (!contentDoc.exists()) {
        const defaultContent: Content = {
          news: [
            {
              id: "news1",
              title: "Welcome to our loyalty program!",
              description: "Start earning rewards today",
              publishedAt: Date.now()
            }
          ],
          events: [],
          ads: [],
          videos: []
        };

        await setDoc(contentRef, defaultContent);
        console.log("✅ Created default content");
      }
    };

    await Promise.race([initialize(), timeout]);
    console.log("✅ Firestore initialized successfully");
    return true;
  } catch (error: any) {
    console.warn("⚠️  Firestore initialization skipped:", error?.message || "Unknown error");
    console.warn("ℹ️  Please enable Firestore in your Firebase project and set up security rules");
    return true;
  }
}

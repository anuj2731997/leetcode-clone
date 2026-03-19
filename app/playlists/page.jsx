
import { currentUser } from '@clerk/nextjs/server'
import { getPlaylistProblems } from "@/modules/problems/actions";
import ProblemsTable from "@/modules/problems/components/problem-table";
import { db } from "@/lib/db";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
export default async function page({searchParams }) {

  const {name} = await searchParams;
  console.log(name);

    const user = await currentUser()
    console.log("User from playlistPage",user)
  
      let dbUser = null;
  
      if(user){
        console.log("inside if user")
           dbUser = await db.user.findUnique({
        where: { clerkId: user.id },
        select: { id: true, role: true }
      });
      }
  
      const {data:problems , error} = await getPlaylistProblems(name,dbUser);

  
        if (error) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-destructive">Error loading problems: {error}</p>
        </div>
      );
    }
  


 
  return (
   <div className="min-h-screen p-6 space-y-6">
  
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
      <Link href="/profile">
        <Button variant="outline" size="icon">
          <ArrowLeft className="size-4" />
        </Button>
      </Link>

      <h1 className="text-2xl font-bold tracking-tight">
        Playlist
      </h1>
    </div>
  </div>

 
  <div className="bg-background rounded-2xl border shadow-sm p-4">
    <ProblemsTable problems={problems} user={dbUser} />
  </div>
</div>
  )
}

import { Card } from "@/components/ui/card";
import { Bookmark, CheckCircle, MapPin } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div>
      <Card className="w-[290px] cursor-pointer shadow-lg m-3 fontHandwritten flex justify-between p-2">
        <div className="left flex flex-col gap-2">
          <Link href="" className="text-[16px] Link to detailedpage">
            the grid is ok
          </Link>
          <span className="duration text-[12px] flex gap-5">
            <span>8 min walk</span>
            <span className="flex checkins ">
              <CheckCircle className="text-[#164b3e] h-4" /> 25
            </span>
          </span>
          <div className="tags flex gap-3">
            <span className="p-1 bg-[#f1ba83]  text-[12px] rounded-md">
              fast
            </span>
            <span className="p-1 bg-[#f1ba83] text-[12px]  rounded-md ">
              quite
            </span>
          </div>
        </div>
        <div className="right flex flex-col gap-5 ">
          <MapPin className="border-1 border rounded-md hover:bg-[#f5f0e8]    h-8 p-2 w-8" />
          <Bookmark className="border-1 bookmark border hover:bg-[#f5f0e8]    rounded-md  h-8 p-2 w-8" />
        </div>
      </Card>
    </div>
  );
}

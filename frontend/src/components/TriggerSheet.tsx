
import type { NodeKind } from "./CreateWorkflow";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Description } from "@radix-ui/react-dialog";
import { useState } from "react";
import type { NodeMetadata } from "./CreateWorkflow";
import type { TimerNodeMetadata } from "@/nodes/triggers/Timer";
import type { PriceTriggerMetadata } from "@/nodes/triggers/PriceTrigger";

// type NodeMetadata=any;

const SUPPORTED_TRIGGERS=[{
    id:"timer",
    title:"Timer",
    description:"Run this trigger every x seconds/minutes",
},{
    id:"price-trigger",
    title:"Price Trigger",
    description:"Runs whenver the price goes above or below a certain number for an asset"
}]

export const SUPPORTED_ASSETS=["SOL","BTC","ETH"];

export const TriggerSheet=({
    onSelect 
}: {
    onSelect:(kind:NodeKind,metadata:NodeMetadata)=>void 
})=>{
    const [metadata,setMetadata]=useState<TimerNodeMetadata | PriceTriggerMetadata>({
      time:3600 
    });
    const [selectedTrigger,setSelectedTrigger]=useState(SUPPORTED_TRIGGERS[0].id)
    console.log("inside triggersheet");

    return  <Sheet open={true}>
    
      <SheetContent> 
        <SheetHeader>
          <SheetTitle>Select trigger</SheetTitle>
          <SheetDescription>
            Select trigger that you need 
            {selectedTrigger}
             <Select value={selectedTrigger} onValueChange={(value)=>setSelectedTrigger(value)}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a trigger" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
            {SUPPORTED_TRIGGERS.map(({id,title,description}) =>
            <>
                {/* <SelectLabel>{title}</SelectLabel> */}
                <SelectItem key={id} value={id}>{title}</SelectItem>
            </>)}
          {/* <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>  */}
        </SelectGroup>
      </SelectContent>
    </Select>
    {selectedTrigger==="timer" && <div>
      Number of seconds after which timer will run 
      <Input value={metadata.time} onChange={(e)=>setMetadata(metadata=>({
          ...metadata,
          time:Number(e.target.value)
        }))}></Input>
      </div>}

      {selectedTrigger==="price-trigger" && <div>
        Price:
        <Input type="text" onChange={(e)=>setMetadata(m=>({
          ...m,
          price:Number(e.target.value)
        }))}></Input>
        Asset 
        <Select value={metadata.asset} onValueChange={(value)=>setMetadata(metadata=>({
          ...metadata,
          asset:value
        }))}> 
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select an asset" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
            {SUPPORTED_ASSETS.map((id) =>
            <>
                {/* <SelectLabel>{title}</SelectLabel> */}
                <SelectItem key={id} value={id}>{id}</SelectItem>
            </>)}
          {/* <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>  */}
        </SelectGroup>
      </SelectContent>
    </Select>
        </div>}
          </SheetDescription>
        </SheetHeader>
         
        <SheetFooter>
          <Button type="submit" onClick={()=>{
            onSelect(
              selectedTrigger,
              metadata
            )

          }}>Create Trigger</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
     
}
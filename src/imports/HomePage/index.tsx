import svgPaths from "./svg-tu3agofwqf";

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] font-['Fredoka_One:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#09080f] text-[80px] whitespace-nowrap">
          <p className="leading-[84px] mb-0">{`Who's My`}</p>
          <p className="leading-[84px]">Roomie?</p>
        </div>
      </div>
    </div>
  );
}

function ParagraphMargin() {
  return (
    <div className="relative shrink-0 w-[611px]" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[32px] relative size-full">
        <p className="[word-break:break-word] font-['Pecita:Book',sans-serif] leading-[26px] not-italic relative shrink-0 text-[#09080f] text-[24px] tracking-[-1px] whitespace-nowrap">Find the roommate you'll actually enjoy living with :)`}</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p2b89e180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d={svgPaths.p7363180} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d="M6.5 1.625V8.125" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#68b8be] h-[56px] relative rounded-[16px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[20px] py-[10px] relative size-full">
        <Icon />
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[20px] text-center text-white whitespace-nowrap">Upload Responses</p>
      </div>
    </div>
  );
}

function Icon1() {
  return <div className="h-[20px] relative shrink-0 w-[21px]" data-name="Icon" />;
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#767682] text-[20px] text-center whitespace-nowrap">See how it works →</p>
        <Icon1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[80px] relative shrink-0 w-[624px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-center pt-[40px] relative size-full">
        <Button />
        <Button1 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col h-[332px] items-start left-[67px] top-[144px] w-[624px]" data-name="Container">
      <Heading />
      <ParagraphMargin />
      <Container1 />
    </div>
  );
}

function Section() {
  return (
    <div className="absolute h-[588px] left-[23px] max-w-[1152px] top-0 w-[724px]" data-name="Section">
      <Container />
    </div>
  );
}

function SectionMargin() {
  return (
    <div className="h-[588px] relative shrink-0 w-[701px]" data-name="Section:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Section />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#767682] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">What Roomie does</p>
      </div>
    </div>
  );
}

function HomePage1() {
  return <div className="h-[130px] relative shrink-0 w-[1088px]" data-name="HomePage" />;
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1152px] pb-[112px] px-[32px] relative shrink-0 w-[1152px]" data-name="Section">
      <Paragraph />
      <HomePage1 />
    </div>
  );
}

function SectionMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Section1 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[28px] relative shrink-0 text-[#f2f2f5] text-[18px] whitespace-nowrap">Four simple steps</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[377.542px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#767682] text-[14px] whitespace-nowrap">From Google Form to final pairs. Takes about five minutes.</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-[377.542px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d="M2.70833 6.5H10.2917" id="Vector" stroke="var(--stroke-0, #F2F2F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
          <path d={svgPaths.p17e9b940} id="Vector_2" stroke="var(--stroke-0, #F2F2F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#f2f2f5] text-[14px] text-center whitespace-nowrap">See how it works</p>
        <Icon2 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between p-[40.667px] relative size-full">
          <Container3 />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1152px] pb-[32px] px-[32px] relative shrink-0 w-[1152px]" data-name="Section">
      <Container2 />
    </div>
  );
}

function SectionMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Section2 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16.5px] relative shrink-0 text-[11px] text-white whitespace-nowrap">R</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#7c3aed] relative rounded-[16px] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#f2f2f5] text-[14px] whitespace-nowrap">{`Who's My Roomie?`}</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <Container8 />
        <Text1 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-[330.667px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[22.75px] relative shrink-0 text-[#767682] text-[14px] w-[331px]">Roommate matching for university administrations.</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col h-[204px] items-start left-0 top-0 w-[330.667px]" data-name="Container">
      <Container7 />
      <Paragraph2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#767682] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">Pages</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[64.052px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[32.5px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Overview</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button3 />
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[87.396px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[44px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">How It Works</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button4 />
    </div>
  );
}

function ListItemMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem1 />
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[48.542px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[24.5px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Results</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button5 />
    </div>
  );
}

function ListItemMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem2 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[61.104px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[31px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Analytics</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button6 />
    </div>
  );
}

function ListItemMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem3 />
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[31.573px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[16px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Help</p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button7 />
    </div>
  );
}

function ListItemMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem4 />
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="h-[188px] relative shrink-0 w-[330.667px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[20px] relative size-full">
        <ListItem />
        <ListItemMargin />
        <ListItemMargin1 />
        <ListItemMargin2 />
        <ListItemMargin3 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col h-[204px] items-start left-[378.67px] top-0 w-[330.667px]" data-name="Container">
      <Heading2 />
      <List />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#767682] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">Support</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[105.083px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[53px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Documentation</p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button8 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[100.656px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[50.5px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Contact Admin</p>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button9 />
    </div>
  );
}

function ListItemMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem6 />
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute h-[20px] left-0 top-[3.33px] w-[95.719px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] left-[48px] text-[#767682] text-[14px] text-center top-[-0.33px] whitespace-nowrap">Release Notes</p>
    </div>
  );
}

function ListItem7() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button10 />
    </div>
  );
}

function ListItemMargin5() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <ListItem7 />
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="h-[116px] relative shrink-0 w-[330.667px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[20px] relative size-full">
        <ListItem5 />
        <ListItemMargin4 />
        <ListItemMargin5 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col h-[204px] items-start left-[757.33px] top-0 w-[330.667px]" data-name="Container">
      <Heading3 />
      <List1 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[204px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container6 />
        <Container9 />
        <Container10 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#767682] text-[12px] whitespace-nowrap">{`2024 Who's My Roomie?`}</p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Consolas:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#767682] text-[12px] whitespace-nowrap">v1.0.0</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[32.667px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.07)] border-solid border-t-[0.667px] inset-0 pointer-events-none" />
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function ContainerMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[56px] relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1152px] px-[32px] py-[64px] relative shrink-0 w-[1152px]" data-name="Container">
      <Container5 />
      <ContainerMargin1 />
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container4 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[0.667px] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.07)] border-solid border-t-[0.667px] inset-0 pointer-events-none" />
      <ContainerMargin />
    </div>
  );
}

function FooterMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[160px] relative size-full">
        <Footer />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#e9fff9] content-stretch flex flex-col items-start pt-[56px] relative size-full" data-name="HomePage">
      <SectionMargin />
      <SectionMargin1 />
      <SectionMargin2 />
      <FooterMargin />
    </div>
  );
}
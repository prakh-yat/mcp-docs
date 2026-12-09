import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { Callout } from "@/components/callout";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Card, Cards } from "fumadocs-ui/components/card";

import {
  Screen,
  ScreenSidebar,
  ScreenBody,
  ScreenTopbar,
  Panel,
  Btn,
  Field,
  Check,
  Table,
  Modal,
  Pin,
  Mark,
  Toolbar
} from "@/components/mock/screen";
import {
  ConnectFields,
  CallbackUrl,
  Scopes,
  ScopePicker
} from "@/components/connect-fields";
import {
  IntegrationDirectory,
  ConnectorCard,
  ConnectorStrip
} from "@/components/integration-directory";
import { StepScreen } from "@/components/step-screen";
import { ConnectorIndex } from "@/components/connector-index";
import { Troubleshooting, FactRow } from "@/components/integration-blocks";
import { ApprovalBadge, ApprovalTable } from "@/components/approval";
import { Hero, FeatureGrid, LogoWall } from "@/components/home";

/** Every component an MDX page may use without importing it. */
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Steps,
    Step,
    Tabs,
    Tab,
    Callout,
    Accordion,
    Accordions,
    Card,
    Cards,
    // Console mockup kit
    Screen,
    ScreenSidebar,
    ScreenBody,
    ScreenTopbar,
    Panel,
    Btn,
    Field,
    Check,
    Table,
    Modal,
    Pin,
    Mark,
    Toolbar,
    StepScreen,
    // Catalogue-driven blocks
    ConnectFields,
    CallbackUrl,
    Scopes,
    ScopePicker,
    Troubleshooting,
    FactRow,
    // The vendor-approval card renders in the page's right-hand rail (see
    // app/docs/[[...slug]]/page.tsx). A body tag left over in older MDX
    // renders nothing rather than a second copy.
    ApprovalNotice: () => null,
    ApprovalBadge,
    ApprovalTable,
    Hero,
    FeatureGrid,
    LogoWall,
    IntegrationDirectory,
    ConnectorCard,
    ConnectorStrip,
    ConnectorIndex,
    ...components
  };
}

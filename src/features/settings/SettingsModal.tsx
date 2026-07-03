import { useState } from "react";
import { t } from "@/utilities/i18n";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsIcon } from "@/components/icons";
import { GeneralSection } from "@/features/settings/GeneralSection";
import { ThumbnailsSection } from "@/features/settings/ThumbnailsSection";
import { BackgroundSection } from "@/features/settings/BackgroundSection";
import { FeaturesSection } from "@/features/settings/FeaturesSection";

export function SettingsModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("settings.open")}
          className="bg-background/40 text-foreground backdrop-blur hover:bg-background/70"
        >
          <SettingsIcon className="h-5 w-5" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{t("settings.title")}</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">{t("settings.tab.general")}</TabsTrigger>
            <TabsTrigger value="thumbnails">
              {t("settings.tab.thumbnails")}
            </TabsTrigger>
            <TabsTrigger value="background">
              {t("settings.tab.background")}
            </TabsTrigger>
            <TabsTrigger value="features">
              {t("settings.tab.features")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <GeneralSection />
          </TabsContent>
          <TabsContent value="thumbnails">
            <ThumbnailsSection />
          </TabsContent>
          <TabsContent value="background">
            <BackgroundSection />
          </TabsContent>
          <TabsContent value="features">
            <FeaturesSection />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

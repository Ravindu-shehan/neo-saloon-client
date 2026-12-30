-- CreateTable
CREATE TABLE "ProductMediaRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "mediaId" TEXT NOT NULL,
    "index" INTEGER NOT NULL,

    CONSTRAINT "ProductMediaRecord_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ProductMediaRecord" ADD CONSTRAINT "ProductMediaRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductMediaRecord" ADD CONSTRAINT "ProductMediaRecord_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

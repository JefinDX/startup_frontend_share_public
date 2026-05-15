"use client"

import { SetStateAction, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react"
import { CreateOfferModal } from "@/components/admin/create-offer-modal"
import { EditOfferModal } from "@/components/admin/edit-offer-modal"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

export default function OffersPage() {
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [selectedOffer, setSelectedOffer] = useState(null)
    const [offers, setOffers] = useState([
        {
            id: 1,
            title: "10% Discount at Pizza Palace",
            description: "Get 10% off on your total bill",
            merchant: "Pizza Palace",
            pointsCost: 500,
            discount: "10% off",
            category: "Dining",
            expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            claimWindow: "7 days",
            isActive: true,
            usageCount: 245,
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        },
        {
            id: 2,
            title: "Free Soft Drink with Dine In",
            description: "Complimentary soft drink with any dine-in order",
            merchant: "Burger Barn",
            pointsCost: 300,
            discount: "Free drink",
            category: "Dining",
            expiryDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
            claimWindow: "14 days",
            isActive: true,
            usageCount: 89,
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        },
        {
            id: 3,
            title: "Free Spa Service (Min ₹1000 spend)",
            description: "Complimentary spa service when spending ₹1000 or more",
            merchant: "Serene Spa",
            pointsCost: 1000,
            discount: "Free service",
            category: "Wellness",
            expiryDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
            claimWindow: "30 days",
            isActive: false,
            usageCount: 12,
            createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        },
    ])

    const handleToggleActive = (id: number) => {
        setOffers(offers.map((offer) => (offer.id === id ? { ...offer, isActive: !offer.isActive } : offer)))
    }

    const handleEdit = (offer: any) => {
        setSelectedOffer(offer)
        setIsEditOpen(true)
    }

    const handleSaveEdit = (updatedOffer: any) => {
        setOffers(offers.map((offer) => (offer.id === updatedOffer.id ? updatedOffer : offer)))
        setIsEditOpen(false)
        setSelectedOffer(null)
    }

    const handleDelete = (id: number) => {
        setOffers(offers.filter((offer) => offer.id !== id))
    }

    const handleCreateOffer = (newOffer: any) => {
        setOffers([
            ...offers,
            {
                ...newOffer,
                id: Math.max(...offers.map((o) => o.id), 0) + 1,
                usageCount: 0,
                createdAt: new Date(),
            },
        ])
        setIsCreateOpen(false)
    }

    return (
        <div className="space-y-4 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Offers & Promotions</h1>
                    <p className="text-sm text-muted-foreground">Manage offers users can redeem with points</p>
                </div>
                <Button onClick={() => setIsCreateOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Offer
                </Button>
            </div>

            <div className="grid gap-4">
                {offers.map((offer) => (
                    <Card key={offer.id}>
                        <CardContent className="pt-6">
                            <div className="grid gap-4 md:grid-cols-6 md:items-center">
                                <div className="md:col-span-2">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h3 className="font-semibold">{offer.title}</h3>
                                            <p className="text-sm text-muted-foreground">{offer.merchant}</p>
                                            <p className="text-xs text-muted-foreground mt-1">{offer.description}</p>
                                        </div>
                                        {offer.isActive ? (
                                            <Badge variant="default" className="ml-2">
                                                Active
                                            </Badge>
                                        ) : (
                                            <Badge variant="outline" className="ml-2">
                                                Inactive
                                            </Badge>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">Points Cost</p>
                                    <p className="font-semibold text-lg">{offer.pointsCost}</p>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">Claim Window</p>
                                    <p className="text-sm font-medium">{offer.claimWindow}</p>
                                    <p className="text-xs">Expires: {format(offer.expiryDate, "MMM dd, yyyy")}</p>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs text-muted-foreground">Usage</p>
                                    <p className="font-semibold">{offer.usageCount}</p>
                                </div>

                                <div className="flex gap-2 flex-wrap md:flex-nowrap">
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleToggleActive(offer.id)}
                                        title={offer.isActive ? "Disable offer" : "Enable offer"}
                                    >
                                        {offer.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => handleEdit(offer)}>
                                        <Edit2 className="h-4 w-4" />
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => handleDelete(offer.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <CreateOfferModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} onSave={handleCreateOffer} />
            {selectedOffer && (
                <EditOfferModal
                    isOpen={isEditOpen}
                    offer={selectedOffer}
                    onClose={() => setIsEditOpen(false)}
                    onSave={handleSaveEdit}
                />
            )}
        </div>
    )
}

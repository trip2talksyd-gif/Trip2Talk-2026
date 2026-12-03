export type Lang = 'en' | 'th'

export type TranslationKey =
  | 'nav.home'
  | 'nav.explore'
  | 'nav.trips'
  | 'nav.gallery'
  | 'nav.calendar'
  | 'nav.pricing'
  | 'nav.about'
  | 'nav.portal'
  | 'nav.favorites'
  | 'nav.messages'
  | 'nav.myTrip'
  | 'nav.account'
  | 'nav.photoGuide'
  | 'nav.help'
  | 'nav.backToApp'
  | 'btn.bookNow'
  | 'btn.exploreTrips'
  | 'btn.viewTrip'
  | 'btn.comingSoon'
  | 'btn.tripCancelled'
  | 'btn.submit'
  | 'btn.copy'
  | 'btn.copied'
  | 'form.name'
  | 'form.nameTh'
  | 'form.nameEn'
  | 'form.firstName'
  | 'form.lastName'
  | 'form.email'
  | 'form.phone'
  | 'form.passport'
  | 'form.dietary'
  | 'form.medical'
  | 'form.oshcProvider'
  | 'form.oshcExpiry'
  | 'form.dob'
  | 'form.emergencyName'
  | 'form.emergencyPhone'
  | 'booking.selectTrip'
  | 'booking.deposit'
  | 'booking.payment'
  | 'booking.confirmation'
  | 'booking.summary'
  | 'booking.reference'
  | 'booking.uploadSlip'
  | 'booking.success'
  | 'booking.waiverRequired'
  | 'common.loading'
  | 'common.error'
  | 'common.success'
  | 'common.retry'
  | 'common.required'
  | 'common.seatsRemaining'
  | 'common.fromPrice'
  | 'common.full'
  | 'common.aurora'
  | 'common.standard'
  | 'common.private'
  | 'common.all'
  | 'common.oneday'
  | 'common.overnight'
  | 'common.multiday'
  | 'home.stats.trips'
  | 'home.stats.group'
  | 'home.stats.photographers'
  | 'home.stats.tripsLabel'
  | 'home.stats.groupLabel'
  | 'home.stats.photographersLabel'
  | 'home.hero.badge'
  | 'home.hero.title.line1'
  | 'home.hero.title.line2'
  | 'home.hero.en.line1'
  | 'home.hero.en.line2'
  | 'home.hero.th.line1'
  | 'home.hero.th.line2'
  | 'home.hero.subtitle'
  | 'home.promo.eyebrow'
  | 'home.promo.title'
  | 'trips.title'
  | 'trips.subtitle'
  | 'trips.empty'
  | 'trips.allList'
  | 'trips.search'
  | 'trips.search.empty'
  | 'trips.going'
  | 'trips.going.note'
  | 'trips.cat.popular'
  | 'trips.cat.desert'
  | 'trips.cat.flagship'
  | 'trips.cat.aurora'
  | 'trips.cat.influencer'
  | 'trips.seatsLeft'
  | 'trips.seatsFull'
  | 'trips.priceTba'
  | 'common.clearSearch'
  | 'detail.tab.details'
  | 'detail.tab.itinerary'
  | 'detail.tab.reviews'
  | 'detail.stat.duration'
  | 'detail.stat.seats'
  | 'detail.stat.perPerson'
  | 'detail.stat.destination'
  | 'detail.stat.group'
  | 'detail.stat.photographer'
  | 'detail.stat.photographerSub'
  | 'detail.highlights'
  | 'detail.includes'
  | 'detail.excludes'
  | 'detail.accommodation'
  | 'detail.visa'
  | 'detail.visaGuide'
  | 'detail.prep'
  | 'detail.photoGuide'
  | 'detail.swipePhotos'
  | 'detail.moreTrips'
  | 'detail.reviews.title'
  | 'detail.reviews.body'
  | 'detail.reviews.cta'
  | 'detail.fromPrice'
  | 'home.hero.destination.tasmania'
  | 'home.hero.destination.uluru'
  | 'home.hero.destination.sydney'
  | 'home.hero.destination.newZealand'
  | 'home.category.title'
  | 'home.category.viewPrefix'
  | 'home.cta.title.line1'
  | 'home.cta.title.line2'
  | 'home.cta.subtitle'
  | 'home.faq.title'
  | 'home.faq.q1'
  | 'home.faq.a1'
  | 'home.faq.q2'
  | 'home.faq.a2'
  | 'home.faq.q3'
  | 'home.faq.a3'
  | 'home.faq.q4'
  | 'home.faq.a4'
  | 'home.faq.q5'
  | 'home.faq.a5'
  | 'home.faq.q6'
  | 'home.faq.a6'
  | 'home.featured'
  | 'home.how.title'
  | 'home.how.subtitle'
  | 'home.how.step1.title'
  | 'home.how.step1.desc'
  | 'home.how.step2.title'
  | 'home.how.step2.desc'
  | 'home.how.step3.title'
  | 'home.how.step3.desc'
  | 'home.how.mock.status'
  | 'home.positioning.title'
  | 'home.positioning.subtitle'
  | 'home.positioning.body'
  | 'home.positioning.note'
  | 'home.positioning.badge'
  | 'home.positioning.social'
  | 'home.positioning.pillar1.title'
  | 'home.positioning.pillar1.desc'
  | 'home.positioning.pillar2.title'
  | 'home.positioning.pillar2.desc'
  | 'home.positioning.pillar3.title'
  | 'home.positioning.pillar3.desc'
  | 'home.positioning.cta.trips'
  | 'home.positioning.cta.gallery'
  | 'home.positioning.readStory'
  | 'home.positioning.stat.trips'
  | 'home.positioning.stat.photographers'
  | 'home.positioning.stat.travelers'
  | 'home.positioning.stat.spots'
  | 'about.notTour.title'
  | 'about.notTour.body'
  | 'home.showcase.title'
  | 'home.showcase.subtitle'
  | 'home.showcase.cta'
  | 'favorites.subtitle'
  | 'favorites.empty'
  | 'favorites.stale'
  | 'favorites.remove'
  | 'favorites.add'
  | 'myTrip.subtitle'
  | 'myTrip.refOrCode'
  | 'myTrip.contact'
  | 'myTrip.or'
  | 'myTrip.lookup'
  | 'myTrip.notFound'
  | 'myTrip.rpcMissing'
  | 'myTrip.error.reference'
  | 'myTrip.error.contact'
  | 'myTrip.error.email'
  | 'myTrip.status'
  | 'myTrip.departure'
  | 'myTrip.paid'
  | 'myTrip.balance'
  | 'myTrip.tripTotal'
  | 'myTrip.messageUs'
  | 'home.features.title'
  | 'home.features.toggle.title'
  | 'home.features.toggle.desc'
  | 'home.features.price.unit'
  | 'home.features.price.note'
  | 'home.features.price.notePrivate'
  | 'home.features.list.1'
  | 'home.features.list.2'
  | 'home.features.list.3'
  | 'home.features.list.4'
  | 'home.features.duration'
  | 'home.features.cta'
  | 'home.features.footer.title'
  | 'home.features.footer.sub'
  | 'home.audience.title'
  | 'home.audience.students'
  | 'home.audience.residents'
  | 'home.audience.couples'
  | 'home.audience.groups'
  | 'pricing.compare'
  | 'pricing.standard.pax'
  | 'pricing.standard.price'
  | 'pricing.standard.desc'
  | 'pricing.standard.check.1'
  | 'pricing.standard.check.2'
  | 'pricing.standard.check.3'
  | 'pricing.standard.cta'
  | 'pricing.private.badge'
  | 'pricing.private.pax'
  | 'pricing.private.price'
  | 'pricing.private.desc'
  | 'pricing.private.check.1'
  | 'pricing.private.check.2'
  | 'pricing.private.check.3'
  | 'pricing.private.cta'
  | 'pricing.page.subtitle'
  | 'pricing.mostPopular'
  | 'pricing.audPerPerson'
  | 'pricing.tier.day.title'
  | 'pricing.tier.day.desc'
  | 'pricing.tier.day.check.1'
  | 'pricing.tier.day.check.2'
  | 'pricing.tier.day.check.3'
  | 'pricing.tier.day.check.4'
  | 'pricing.tier.day.cta'
  | 'pricing.tier.multi.title'
  | 'pricing.tier.multi.desc'
  | 'pricing.tier.multi.check.1'
  | 'pricing.tier.multi.check.2'
  | 'pricing.tier.multi.check.3'
  | 'pricing.tier.multi.check.4'
  | 'pricing.tier.multi.cta'
  | 'pricing.tier.flagship.title'
  | 'pricing.tier.flagship.desc'
  | 'pricing.tier.flagship.check.1'
  | 'pricing.tier.flagship.check.2'
  | 'pricing.tier.flagship.check.3'
  | 'pricing.tier.flagship.check.4'
  | 'pricing.tier.flagship.cta'
  | 'pricing.payid.title'
  | 'pricing.payid.body'
  | 'pricing.payid.account'
  | 'pricing.card.intro'
  | 'pricing.card.cta'
  | 'pricing.card.fee'
  | 'pricing.ways.title'
  | 'pricing.ways.intro'
  | 'pricing.ways.card.title'
  | 'pricing.ways.card.body'
  | 'pricing.ways.card.fee'
  | 'pricing.ways.afterpay.title'
  | 'pricing.ways.afterpay.body'
  | 'pricing.ways.afterpay.fee'
  | 'pricing.ways.afterpay.link'
  | 'afterpay.badge.alt'
  | 'afterpay.legal'
  | 'pricing.ways.payid.title'
  | 'pricing.ways.payid.body'
  | 'pricing.ways.payid.fee'
  | 'pricing.cancel.title'
  | 'pricing.cancel.intro'
  | 'pricing.cancel.col.condition'
  | 'pricing.cancel.col.outcome'
  | 'pricing.cancel.rule.1.condition'
  | 'pricing.cancel.rule.1.outcome'
  | 'pricing.cancel.rule.2.condition'
  | 'pricing.cancel.rule.2.outcome'
  | 'pricing.cancel.rule.3.condition'
  | 'pricing.cancel.rule.3.outcome'
  | 'pricing.cancel.rule.4.condition'
  | 'pricing.cancel.rule.4.outcome'
  | 'pricing.cancel.rule.5.condition'
  | 'pricing.cancel.rule.5.outcome'
  | 'calendar.value.badge'
  | 'calendar.value.heading.line1'
  | 'calendar.value.heading.line2'
  | 'calendar.value.negative.1'
  | 'calendar.value.negative.2'
  | 'calendar.value.negative.3'
  | 'calendar.value.negative.4'
  | 'calendar.value.negative.5'
  | 'calendar.value.positive.1'
  | 'calendar.value.positive.2'
  | 'calendar.value.positive.3'
  | 'calendar.value.positive.4'
  | 'calendar.value.positive.5'
  | 'calendar.photo.eyebrow'
  | 'calendar.photo.heading.line1'
  | 'calendar.photo.heading.line2'
  | 'calendar.photo.sub'
  | 'calendar.photo.feature.1.title'
  | 'calendar.photo.feature.1.desc'
  | 'calendar.photo.feature.2.title'
  | 'calendar.photo.feature.2.desc'
  | 'calendar.photo.feature.3.title'
  | 'calendar.photo.feature.3.desc'
  | 'calendar.trips.badge'
  | 'calendar.banner.title'
  | 'calendar.banner.sub'
  | 'calendar.empty'
  | 'calendar.moreDestinations'
  | 'calendar.weekday.mon'
  | 'calendar.weekday.tue'
  | 'calendar.weekday.wed'
  | 'calendar.weekday.thu'
  | 'calendar.weekday.fri'
  | 'calendar.weekday.sat'
  | 'calendar.weekday.sun'
  | 'gallery.empty'
  | 'gallery.emptyCategory'
  | 'gallery.exampleAlbum'
  | 'gallery.inspiration'
  | 'gallery.authenticity'
  | 'photoGuide.back'
  | 'photoGuide.hub.badge'
  | 'photoGuide.hub.title'
  | 'photoGuide.hub.subtitle'
  | 'photoGuide.readGuide'
  | 'photoGuide.hub.albumTitle'
  | 'photoGuide.hub.albumSub'
  | 'photoGuide.hub.dragHint'
  | 'photoGuide.swipeMore'
  | 'photoGuide.fromTheRoad'
  | 'photoGuide.posing.eyebrow'
  | 'photoGuide.posing.title'
  | 'photoGuide.posing.sub'
  | 'photoGuide.posing.posesTitle'
  | 'photoGuide.posing.seasonTitle'
  | 'photoGuide.posing.seasonSub'
  | 'photoGuide.posing.quote'
  | 'photoGuide.posing.quoteBy'
  | 'photoGuide.camera.eyebrow'
  | 'photoGuide.camera.title'
  | 'photoGuide.camera.sub'
  | 'photoGuide.camera.examples'
  | 'photoGuide.camera.table.scene'
  | 'photoGuide.camera.table.aperture'
  | 'photoGuide.camera.table.shutter'
  | 'photoGuide.camera.table.iso'
  | 'photoGuide.camera.table.notes'
  | 'photoGuide.camera.disclaimer'
  | 'photoGuide.camera.gear'
  | 'photoGuide.camera.metering.title'
  | 'photoGuide.camera.metering.intro'
  | 'photoGuide.camera.metering.bestFor'
  | 'photoGuide.camera.metering.menu'
  | 'photoGuide.camera.metering.swipe'
  | 'photoGuide.mobile.eyebrow'
  | 'photoGuide.mobile.title'
  | 'photoGuide.mobile.sub'
  | 'photoGuide.mobile.landscape'
  | 'photoGuide.mobile.portrait'
  | 'photoGuide.mobile.angles.title'
  | 'photoGuide.mobile.angles.intro'
  | 'photoGuide.mobile.angles.tip'
  | 'photoGuide.mobile.angles.eyebrow'
  | 'photoGuide.mobile.angles.cta.eyebrow'
  | 'photoGuide.mobile.angles.cta.title'
  | 'photoGuide.mobile.angles.cta.sub'
  | 'photoGuide.mobile.angles.cta.button'
  | 'photoGuide.follow'
  | 'photoGuide.nzVisa.eyebrow'
  | 'photoGuide.nzVisa.title'
  | 'photoGuide.nzVisa.sub'
  | 'photoGuide.nzVisa.body'
  | 'photoGuide.nzVisa.processTitle'
  | 'photoGuide.nzVisa.process'
  | 'photoGuide.nzVisa.disclaimer'
  | 'photoGuide.nzVisa.officialCta'
  | 'photoGuide.nzVisa.videoTitle'
  | 'photoGuide.nzVisa.videoCredit'
  | 'photoGuide.nzVisa.videoNote'
  | 'favorites.saved'
  | 'favorites.savedTripsLabel'
  | 'trips.suggested'
  | 'account.guestBadge'
  | 'account.guestSub'
  | 'account.language'
  | 'about.positioning'
  | 'about.page.eyebrow'
  | 'about.page.title'
  | 'about.hero.heading'
  | 'about.hero.story'
  | 'about.hero.stat.trips'
  | 'about.hero.stat.photographers'
  | 'about.hero.stat.travelers'
  | 'about.saen.bio'
  | 'about.awards.heading'
  | 'about.awards.stat'
  | 'about.awards.cat.seascape'
  | 'about.awards.cat.bw'
  | 'about.awards.cat.creative'
  | 'about.awards.gallery'
  | 'about.awards.press.heading'
  | 'about.awards.press.1.name'
  | 'about.awards.press.1.context'
  | 'about.awards.press.2.name'
  | 'about.awards.press.2.context'
  | 'about.awards.press.3.name'
  | 'about.awards.press.3.context'
  | 'about.ploy.bio'
  | 'about.whatToKnow.title'
  | 'about.whatToKnow.body'
  | 'about.contact.studio'
  | 'about.contact.hours'
  | 'about.contact.footer'
  | 'about.stats.heading.line1'
  | 'about.stats.heading.line2'
  | 'about.stats.intro'
  | 'about.stats.1.label'
  | 'about.stats.1.desc'
  | 'about.stats.2.label'
  | 'about.stats.2.desc'
  | 'about.stats.3.label'
  | 'about.stats.3.desc'
  | 'about.destinations'
  | 'about.oshc'
  | 'about.contact'
  | 'about.crew'
  | 'about.tips'
  | 'waiver.title'
  | 'waiver.signName'
  | 'waiver.alreadySubmitted'
  | 'quote.title'
  | 'quote.subtitle'
  | 'quote.extraDays'
  | 'quote.price'
  | 'quote.deadline'
  | 'quote.note'
  | 'quote.payNow'
  | 'quote.payFull'
  | 'quote.noOnSite'
  | 'quote.expired'
  | 'quote.cancelled'
  | 'quote.paid'
  | 'quote.payidHint'
  | 'quote.invalid'
  | 'quote.loading'
  | 'quote.afterpay'
  | 'safety.title'
  | 'safety.subtitle'
  | 'safety.emergencyName'
  | 'safety.emergencyPhone'
  | 'safety.allergies'
  | 'safety.allergies.ph'
  | 'safety.medical'
  | 'safety.medical.ph'
  | 'safety.insuranceProvider'
  | 'safety.insuranceProvider.ph'
  | 'safety.insurancePolicy'
  | 'safety.insurancePolicy.ph'
  | 'safety.otherNotes'
  | 'safety.otherNotes.ph'
  | 'safety.emergencyRequired'
  | 'safety.insuranceType'
  | 'safety.oshcMembership'
  | 'safety.oshcRiskRequired'
  | 'safety.travelProvider'
  | 'safety.travelPolicy'
  | 'safety.flightToggle'
  | 'safety.flightNzNote'
  | 'safety.flightFirst'
  | 'safety.flightLast'
  | 'safety.flightDob'
  | 'safety.flightPassport'
  | 'safety.flightNationality'
  | 'safety.flightFf'
  | 'confirm.title'
  | 'confirm.subtitle'
  | 'confirm.noInvoice'
  | 'confirm.nextTitle'
  | 'confirm.next.1'
  | 'confirm.next.card.1'
  | 'confirm.next.card.pending'
  | 'confirm.next.afterpay.1'
  | 'confirm.next.card.remaining'
  | 'confirm.next.2'
  | 'confirm.next.3'
  | 'confirm.check.deposit'
  | 'confirm.check.waiver'
  | 'confirm.check.safety'
  | 'confirm.check.facebook'
  | 'confirm.download'
  | 'confirm.email'
  | 'confirm.open'
  | 'staff.safety.quickView'
  | 'staff.safety.none'
  | 'staff.safety.allergies'
  | 'staff.safety.medical'
  | 'staff.safety.insurance'
  | 'staff.safety.notes'
  | 'staff.payments.title'
  | 'staff.payments.search'
  | 'staff.payments.progress'
  | 'staff.payments.add'
  | 'staff.payments.markPaid'
  | 'staff.income.title'
  | 'lang.toggle'
  | 'validation.email'
  | 'validation.phone'
  | 'validation.required'
  | 'validation.waiverClauses'
  | 'booking.rlsError'
  | 'booking.seatsFull'
  | 'pin.locked'
  | 'pin.invalid'
  | 'pin.connection'
  | 'pin.welcome'
  | 'toast.bookingSuccess'
  | 'toast.bookingFailed'
  | 'toast.paymentUpdated'
  | 'toast.paymentFailed'
  | 'contact.findUs'
  | 'contact.facebook'
  | 'contact.facebook.sub'
  | 'contact.messenger'
  | 'contact.messenger.sub'
  | 'contact.email'
  | 'contact.email.sub'
  | 'contact.phone'
  | 'contact.phone.sub'
  | 'contact.line'
  | 'contact.line.sub'
  | 'contact.googleReviews'
  | 'contact.googleReviews.sub'
  | 'footer.tagline.line1'
  | 'footer.tagline.line2'
  | 'footer.social.label'
  | 'footer.lucky.text'
  | 'footer.nav.title1'
  | 'footer.nav.title2'
  | 'footer.nav.title3'
  | 'footer.info.terms'
  | 'footer.info.privacy'
  | 'footer.info.cancellation'
  | 'footer.info.payment'
  | 'footer.info.help'
  | 'footer.info.contact'
  | 'footer.info.portal'
  | 'footer.bottom.cta.line1'
  | 'footer.bottom.cta.line2'
  | 'footer.subscribe.placeholder'
  | 'footer.subscribe.button'
  | 'footer.subscribe.toast'
  | 'footer.copyright'
  | 'nav.discover'
  | 'nav.experience'
  | 'nav.packages'
  | 'nav.thePro'
  | 'discover.hello'
  | 'discover.helloNamed'
  | 'discover.headline'
  | 'discover.tagline'
  | 'discover.credit'
  | 'discover.spotCount'
  | 'discover.search'
  | 'discover.filter'
  | 'discover.chip.all'
  | 'discover.chip.aurora'
  | 'discover.chip.portrait'
  | 'discover.chip.nature'
  | 'discover.chip.landscape'
  | 'discover.chip.coastal'
  | 'discover.chip.night'
  | 'discover.masterpiece'
  | 'discover.nearby'
  | 'discover.seeAll'
  | 'discover.latest'
  | 'discover.mapTeaser'
  | 'discover.mapTeaserSub'
  | 'discover.loadMore'
  | 'discover.cta'
  | 'discover.ctaLead'
  | 'discover.ctaBold'
  | 'discover.feedCta.trip'
  | 'discover.feedCta.allTrips'
  | 'discover.back'
  | 'discover.favorite'
  | 'discover.unfavorite'
  | 'discover.openSpot'
  | 'discover.emptyTitle'
  | 'discover.emptyBody'
  | 'discover.clearFilters'
  | 'hero.playVideo'
  | 'spot.back'
  | 'spot.bestTime'
  | 'spot.morning'
  | 'spot.evening'
  | 'spot.night'
  | 'spot.access'
  | 'spot.privateCar'
  | 'spot.publicTransport'
  | 'spot.gear'
  | 'spot.gearLandscape'
  | 'spot.gearPortrait'
  | 'spot.openMaps'
  | 'spot.cta'
  | 'spot.ctaSoon'
  | 'spot.missing'
  | 'spot.librarySoon'
  | 'spot.drone'
  | 'spot.droneAllowed'
  | 'spot.droneRestricted'
  | 'spot.droneProhibited'
  | 'spots.title'
  | 'spots.subtitle'
  | 'spots.viewMap'
  | 'spots.viewList'
  | 'spots.sortNearest'
  | 'spots.sortPopular'
  | 'spots.sortNewest'
  | 'spots.navigate'
  | 'spots.tripCta'
  | 'spots.tips'
  | 'spots.cameraSettings'
  | 'spot.exampleShot'
  | 'nav.appTabs'
  | 'experience.badge'
  | 'experience.title'
  | 'experience.body'
  | 'experience.back'

type Map = Record<TranslationKey, string>

const en: Map = {
  'nav.home': 'Home',
  'nav.explore': 'Explore',
  'nav.trips': 'Trips',
  'nav.gallery': 'Gallery',
  'nav.calendar': 'Calendar',
  'nav.pricing': 'Pricing',
  'nav.about': 'About',
  'nav.portal': 'Portal',
  'nav.favorites': 'Favorites',
  'nav.messages': 'Messages',
  'nav.myTrip': 'My Trip',
  'nav.account': 'Account',
  'nav.photoGuide': 'Photo Guide',
  'nav.help': 'Help',
  'nav.backToApp': 'Back to the app',
  'btn.bookNow': 'Book Now',
  'btn.exploreTrips': 'Explore Trips',
  'btn.viewTrip': 'View Trip',
  'btn.comingSoon': 'Coming soon',
  'btn.tripCancelled': 'This trip has been cancelled',
  'btn.submit': 'Submit Booking',
  'btn.copy': 'Copy',
  'btn.copied': 'Copied!',
  'form.name': 'Name',
  'form.nameTh': 'Name (Thai)',
  'form.nameEn': 'Name (English)',
  'form.firstName': 'ชื่อ (First name)',
  'form.lastName': 'นามสกุล (Last name)',
  'form.email': 'Email',
  'form.phone': 'Phone',
  'form.passport': 'Passport Number / Student ID',
  'form.dietary': 'Dietary Requirements',
  'form.medical': 'Medical Conditions',
  'form.oshcProvider': 'OSHC Provider',
  'form.oshcExpiry': 'OSHC Expiry Date',
  'form.dob': 'Date of Birth',
  'form.emergencyName': 'Emergency Contact Name',
  'form.emergencyPhone': 'Emergency Contact Phone',
  'booking.selectTrip': 'Select a trip',
  'booking.deposit': 'Deposit due',
  'booking.payment': 'PayID Payment',
  'booking.confirmation': 'Booking Confirmed!',
  'booking.summary': 'Trip Summary',
  'booking.reference': 'Booking Reference',
  'booking.uploadSlip': 'Upload payment slip',
  'booking.success': 'จองสำเร็จแล้ว!',
  'booking.waiverRequired': 'Please sign the waiver before booking.',
  'common.loading': 'Loading…',
  'common.error': 'Something went wrong. Please try again.',
  'common.success': 'Success',
  'common.retry': 'Try again',
  'common.required': 'Required',
  'common.seatsRemaining': 'seats left',
  'common.fromPrice': 'From',
  'common.full': 'Full',
  'common.aurora': 'Aurora Trip',
  'common.standard': 'Standard',
  'common.private': 'Private',
  'common.all': 'All',
  'common.oneday': 'One Day',
  'common.overnight': 'Overnight',
  'common.multiday': 'Multi-day',
  'common.clearSearch': 'Clear search',
  'home.stats.trips': '13 Trips',
  'home.stats.group': '100% Small Group',
  'home.stats.photographers': 'Local Photographers',
  'home.stats.tripsLabel': 'Trips',
  'home.stats.groupLabel': 'Group size',
  'home.stats.photographersLabel': 'Photographers',
  'home.hero.badge': 'Photography trip with a pro photographer',
  'home.hero.title.line1': 'Photo journeys',
  'home.hero.title.line2': 'worth remembering',
  'home.hero.en.line1': 'Capture Moments',
  'home.hero.en.line2': 'Worth Showing Off',
  // Unicode escapes keep Thai combining marks (็ ี ่) safe from editor/encoding mangling.
  'home.hero.th.line1':
    '\u0E2D\u0E2D\u0E01\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E20\u0E32\u0E1E', // ออกไปเก็บภาพ
  'home.hero.th.line2':
    '\u0E17\u0E35\u0E48\u0E17\u0E38\u0E01\u0E04\u0E19\u0E2D\u0E22\u0E32\u0E01\u0E14\u0E39', // ที่ทุกคนอยากดู
  'home.hero.subtitle':
    'Photo trips across Australia & New Zealand — fully arranged, with a professional photographer guiding and driving you the whole way.',
  'home.promo.eyebrow': "Let's Learn and Practice",
  'home.promo.title': 'New: Photo Guide — poses, camera & phone tips',
  'trips.title': 'Find Your Trip',
  'trips.subtitle': 'Small groups, pro photographer on every trip.',
  'trips.empty': 'No trips in this category yet — check back soon.',
  'trips.allList': 'All trips',
  'trips.search': 'Search destination...',
  'trips.search.empty': 'No trips match your search.',
  'trips.going': 'Connect with people going',
  'trips.going.note': 'Join the Facebook group chat — live traveler list coming later.',
  'trips.cat.popular': 'Popular',
  'trips.cat.desert': 'Desert',
  'trips.cat.flagship': 'Flagship',
  'trips.cat.aurora': 'Aurora',
  'trips.cat.influencer': 'Influencer',
  'trips.seatsLeft': 'left',
  'trips.seatsFull': 'Full',
  'trips.priceTba': 'Price TBA',
  'detail.tab.details': 'Details',
  'detail.tab.itinerary': 'Itinerary',
  'detail.tab.reviews': 'Reviews',
  'detail.stat.duration': 'Duration',
  'detail.stat.seats': 'Seats',
  'detail.stat.perPerson': 'Per person',
  'detail.stat.destination': 'Destination',
  'detail.stat.group': 'Group size',
  'detail.stat.photographer': 'Pro photographer',
  'detail.stat.photographerSub': 'Every trip',
  'detail.highlights': 'Highlights',
  'detail.includes': "What's included",
  'detail.excludes': 'Not included',
  'detail.accommodation': 'Accommodation',
  'detail.visa': 'Visa',
  'detail.visaGuide': 'Read the self-apply guide →',
  'detail.prep': 'Trip Preparation',
  'detail.photoGuide': 'Read the Photo Guide before you go',
  'detail.swipePhotos': '↔ Swipe for more photos',
  'detail.moreTrips': 'More Trips For You',
  'detail.reviews.title': 'Guest reviews',
  'detail.reviews.body':
    "We don't publish review scores here yet — read real comments and guest photos on our Facebook Page.",
  'detail.reviews.cta': 'See reviews on Facebook',
  'detail.fromPrice': 'From',
  'home.hero.destination.tasmania': 'Tasmania',
  'home.hero.destination.uluru': 'Uluru',
  'home.hero.destination.sydney': 'Sydney',
  'home.hero.destination.newZealand': 'New Zealand',
  'home.category.title': 'Find your trip',
  'home.category.viewPrefix': 'View',
  'home.cta.title.line1': 'Ready for Your Next',
  'home.cta.title.line2': 'Photo Adventure?',
  'home.cta.subtitle': 'Small groups, real photographers, unforgettable trips',
  'home.faq.title': 'Frequently Asked Questions',
  'home.faq.q1': "What's included in the trip price?",
  'home.faq.a1':
    'Private transport with a driver, a professional photographer for the whole trip, drinking water, and park/entry fees where listed. Flights, meals, and travel insurance are not included unless stated on the specific trip page.',
  'home.faq.q2': 'Do I need OSHC or travel insurance?',
  'home.faq.a2':
    "We strongly recommend it, and student-visa holders must confirm their OSHC covers domestic travel. Trip2Talk isn't a substitute for insurance — see the waiver for full details.",
  'home.faq.q3': 'How big are the groups?',
  'home.faq.a3':
    'Small by design — usually 4 to 6 people per trip. Some premium trips can run as a private group of 2-3 at a higher rate; check the specific trip page.',
  'home.faq.q4': 'Can I get a private room?',
  'home.faq.a4':
    'Standard trips include shared dormitory-style accommodation. Private room upgrades are available on most trips for an extra cost per night — message us before booking to arrange it.',
  'home.faq.q5': "What if the aurora or Milky Way doesn't show?",
  'home.faq.a5':
    'Aurora and Milky Way sightings depend on nature — clear skies, solar activity (KP index), and no light pollution. We choose the best known viewing spots and timing, but sightings are never guaranteed and are not refundable if conditions don\'t cooperate.',
  'home.faq.q6': 'How do I pay, and what if I need to cancel?',
  'home.faq.a6':
    'Pay a deposit to hold your seat, then pay the balance before departure. If you cancel, there is no cash refund: 10 or more days’ notice moves the trip or keeps credit, 3–9 days can be transferred, and 0–2 days or a no-show is not refunded, including the deposit. If Trip2Talk cancels because the group is too small, the weather, or the trip cannot run, you choose a full refund of what you paid or credit. These terms apply to bookings made from [publish date]. Earlier bookings keep the terms given at booking. See the cancellation page.',
  'home.featured': 'Featured Trips',
  'home.how.title': 'See Trip2Talk in action',
  'home.how.subtitle': 'From picking a date to getting your photos back — here is the whole trip.',
  'home.how.step1.title': 'Pick your trip & date',
  'home.how.step1.desc': 'Browse real departure dates, check seats left, and find the destination that fits your style.',
  'home.how.step2.title': 'Lock your seat with a deposit',
  'home.how.step2.desc': 'Transfer the deposit via PayID — no account, no app download, just a bank transfer.',
  'home.how.step3.title': 'Travel with your group',
  'home.how.step3.desc': 'Meet your small group and photographer on the day. Edited photos follow after the trip.',
  'home.how.mock.status': 'Deposit confirmed',
  'home.positioning.title': "We're Not a Tour Company",
  'home.positioning.subtitle': "We're photographers — and you're the subject.",
  'home.positioning.body':
    "Every Trip2Talk trip is a photography package first, a trip second. We take you to each location at its most beautiful light — golden hour, blue hour, aurora windows — with one professional photographer who guides and drives you the whole way. Along the way, we'll show you how to get the shot yourself, so you leave with both stunning photos and new skills. This isn't a guided sightseeing tour with photos as an afterthought — it's a photo trip, built around getting you the shot.",
  'home.positioning.note':
    'Note: our trips are especially popular with those who want to feel like the subject of a real photoshoot, not just a tourist with a phone camera.',
  'home.positioning.badge': 'Photo Trip · Trip2Talk',
  'home.positioning.social': 'Real guests · Real photos',
  'home.positioning.pillar1.title': 'Small Group, Full Attention',
  'home.positioning.pillar1.desc':
    "Just 4–5 people a trip, so nobody's waiting around for their turn with the camera.",
  'home.positioning.pillar2.title': 'We Chase the Real Light',
  'home.positioning.pillar2.desc':
    "We plan around golden hour and blue hour because that's when places actually look their best.",
  'home.positioning.pillar3.title': "Photos You'll Actually Keep",
  'home.positioning.pillar3.desc':
    "Edited, high-quality shots you'll want to look back on — not just another folder of phone pics.",
  'home.positioning.cta.trips': 'See our trips →',
  'home.positioning.cta.gallery': 'See sample work',
  'home.positioning.readStory': 'Want to know how we differ from a regular tour? Read our story →',
  'home.positioning.stat.trips': 'Trips',
  'home.positioning.stat.photographers': 'Photographers',
  'home.positioning.stat.travelers': 'Travelers',
  'home.positioning.stat.spots': 'Photo Spots',
  'about.notTour.title': "We're not a tour company",
  'about.notTour.body':
    "Trip2Talk is a photography package first — nature as your studio at each location's best light, with one pro photographer who guides and drives. We teach you how to get the shot yourself. This isn't sightseeing with photos as an afterthought.",
  'home.showcase.title': 'Real trips, real photos',
  'home.showcase.subtitle': 'A few trips currently open for booking.',
  'home.showcase.cta': 'View all trips',
  'favorites.subtitle': 'Saved on this device — no account needed.',
  'favorites.empty': 'No saved trips yet. Tap the heart on any trip card to save it here.',
  'favorites.stale': 'Some saved trip codes are no longer listed. You can remove them below.',
  'favorites.remove': 'Remove',
  'favorites.add': 'Save trip',
  'myTrip.subtitle':
    'Enter your booking reference or trip code, plus the email or phone from checkout.',
  'myTrip.refOrCode': 'Booking reference or trip code',
  'myTrip.contact': 'Email or phone',
  'myTrip.or': 'or',
  'myTrip.lookup': 'Look up my trip',
  'myTrip.notFound': 'No booking matched that reference and contact. Check and try again.',
  'myTrip.rpcMissing':
    'Trip lookup is not available yet (Edge Function not deployed). Message us on Facebook with your booking reference.',
  'myTrip.error.reference': 'Booking reference is required.',
  'myTrip.error.contact': 'Enter your email or phone.',
  'myTrip.error.email': 'Please enter a valid email.',
  'myTrip.status': 'Status',
  'myTrip.departure': 'Departure',
  'myTrip.paid': 'Paid so far',
  'myTrip.balance': 'Balance owing',
  'myTrip.tripTotal': 'Trip total',
  'myTrip.messageUs': 'Message us on Facebook to arrange flights, installments, or pickup.',
  'home.features.title': 'Trip rate',
  'home.features.toggle.title': 'Want a private group?',
  'home.features.toggle.desc':
    'Upgrade to a private seat block with your own photographer focus and flexible timing on the day.',
  'home.features.price.unit': '/ person',
  'home.features.price.note': 'Standard seat',
  'home.features.price.notePrivate': 'Private upgrade',
  'home.features.list.1': 'Small group of 6 max',
  'home.features.list.2': 'Pro photographer on every trip',
  'home.features.list.3': 'Private transport included',
  'home.features.list.4': 'Edited photo set after the trip',
  'home.features.duration': '3D2N typical',
  'home.features.cta': 'Book a trip',
  'home.features.footer.title': 'Trip2Talk Pricing',
  'home.features.footer.sub': 'Pricing',
  'home.audience.title': 'Who is this trip for?',
  'home.audience.students': 'Thai Students',
  'home.audience.residents': 'PR & Residents',
  'home.audience.couples': 'Couples',
  'home.audience.groups': 'Friend Groups',
  'pricing.compare': 'Standard vs Private',
  'pricing.standard.pax': '4–6 guests',
  'pricing.standard.price': 'Listed price',
  'pricing.standard.desc': 'Standard small group — best value, departs when minimum is met',
  'pricing.standard.check.1': 'Best value pricing',
  'pricing.standard.check.2': 'Same professional photographer for every group',
  'pricing.standard.check.3': 'Departs when the group minimum is met',
  'pricing.standard.cta': 'View all trips',
  'pricing.private.badge': 'Recommended',
  'pricing.private.pax': '1–3 guests',
  'pricing.private.price': 'Premium rate',
  'pricing.private.desc': 'Guaranteed departure with flexible scheduling',
  'pricing.private.check.1': 'Guaranteed departure — no waiting to fill a group',
  'pricing.private.check.2': 'Choose your own travel dates',
  'pricing.private.check.3': 'Full privacy throughout the trip',
  'pricing.private.cta': 'Book a private trip',
  'pricing.page.subtitle': 'Sample figures — live trip pages show exact AUD pricing',
  'pricing.mostPopular': 'Most popular',
  'pricing.audPerPerson': 'AUD / person',
  'pricing.tier.day.title': 'One-day trips',
  'pricing.tier.day.desc': 'A few hours with one professional photographer — light logistics',
  'pricing.tier.day.check.1': '3-hour photo session',
  'pricing.tier.day.check.2': 'Local professional photographer',
  'pricing.tier.day.check.3': 'Unlimited edited photos',
  'pricing.tier.day.check.4': 'Online album delivery',
  'pricing.tier.day.cta': 'Book a one-day trip',
  'pricing.tier.multi.title': 'Multi-day trips',
  'pricing.tier.multi.desc': '3–4 days with vehicle + driver and lodging support',
  'pricing.tier.multi.check.1': 'Everything in a one-day trip',
  'pricing.tier.multi.check.2': 'SUV and driver included',
  'pricing.tier.multi.check.3': 'Accommodation booking help',
  'pricing.tier.multi.check.4': 'Park fees and permits',
  'pricing.tier.multi.cta': 'Book a multi-day trip',
  'pricing.tier.flagship.title': 'Flagship trips',
  'pricing.tier.flagship.desc': '6 days with flight coordination — our fullest itinerary',
  'pricing.tier.flagship.check.1': 'Everything in a multi-day trip',
  'pricing.tier.flagship.check.2': 'Flight booking assistance',
  'pricing.tier.flagship.check.3': '5+ nights accommodation',
  'pricing.tier.flagship.check.4': 'Lead photographer on every trip',
  'pricing.tier.flagship.cta': 'Book a flagship trip',
  'pricing.payid.title': 'Paying with PayID',
  'pricing.payid.body':
    'PayID is an instant bank-to-bank transfer in Australia — you pay from your banking app, with no extra fee from us. Send the deposit to one of the mobile PayIDs below; the account name must match exactly. Copy-and-paste details are also on the booking form.',
  'pricing.payid.account': 'Account name',
  'pricing.card.intro': 'Prefer to pay by card? You can also pay by Visa/Mastercard.',
  'pricing.card.cta': 'Pay by Card',
  'pricing.card.fee':
    'Opens the same Square card checkout as booking after you choose a trip. A 2% card fee applies — PayID has no fee.',
  'pricing.ways.title': 'Ways to pay',
  'pricing.ways.intro':
    'Compare card, Afterpay, and PayID. PayID is the no-fee option from us.',
  'pricing.ways.card.title': 'Card (Visa / Mastercard)',
  'pricing.ways.card.body':
    'Pay securely via Square. We accept Visa and Mastercard, including Thai-issued cards. A 2% surcharge is added at checkout and shown clearly before you pay.',
  'pricing.ways.card.fee': '2% surcharge',
  'pricing.ways.afterpay.title': 'Afterpay',
  'pricing.ways.afterpay.body':
    'Pay in 4 instalments through Square. No surcharge from us.',
  'pricing.ways.afterpay.fee': 'No surcharge',
  'pricing.ways.afterpay.link': 'How Afterpay works',
  'afterpay.badge.alt': 'Afterpay — now accepted here',
  'afterpay.legal':
    'Late fees, eligibility criteria and T&Cs apply. Afterpay Australia Pty Ltd Australian Credit Licence 527911.',
  'pricing.ways.payid.title': 'PayID',
  'pricing.ways.payid.body':
    'Instant bank transfer in Australia. No fee from us — details are in the PayID section below.',
  'pricing.ways.payid.fee': 'No fee',
  'pricing.cancel.title': 'Cancellation & refund policy',
  'pricing.cancel.intro':
    'Trip2Talk takes PayID (AUD) deposits before travel. All amounts are in Australian dollars.',
  'pricing.cancel.col.condition': 'Condition',
  'pricing.cancel.col.outcome': 'Outcome',
  'pricing.cancel.rule.1.condition': 'Cancel 10+ days before departure',
  'pricing.cancel.rule.1.outcome': 'Reschedule or hold credit for a later trip',
  'pricing.cancel.rule.2.condition': 'Cancel 3–9 days before departure',
  'pricing.cancel.rule.2.outcome': 'Transfer to another traveller only — no cash refund',
  'pricing.cancel.rule.3.condition': 'Cancel 0–2 days before departure',
  'pricing.cancel.rule.3.outcome': 'No refund in any case, including deposit',
  // Same choice when Trip2Talk cannot run the trip. Not the customer-cancel rows above.
  'pricing.cancel.rule.4.condition': 'Weather, or another reason we cannot run the trip',
  'pricing.cancel.rule.4.outcome': 'You choose a full refund of what you have paid, or credit',
  'pricing.cancel.rule.5.condition': 'Minimum group size not met',
  'pricing.cancel.rule.5.outcome': 'You choose a full refund of what you have paid, or credit',
  'calendar.value.badge': 'Book with confidence',
  'calendar.value.heading.line1': 'Stop guessing travel dates.',
  'calendar.value.heading.line2': 'Book with confidence.',
  'calendar.value.negative.1': 'Never sure if enough travelers will join',
  'calendar.value.negative.2': 'Availability is hard to check',
  'calendar.value.negative.3': 'Seats sell out with no early warning',
  'calendar.value.negative.4': 'Pricing feels unclear',
  'calendar.value.negative.5': 'No single calendar to compare trips',
  'calendar.value.positive.1': 'One calendar shows real seat counts',
  'calendar.value.positive.2': 'Clear pricing upfront',
  'calendar.value.positive.3': 'Real-time seat availability',
  'calendar.value.positive.4': 'Small groups already confirmed',
  'calendar.value.positive.5': 'Book online instantly',
  'calendar.photo.eyebrow': 'Every trip includes a photographer',
  'calendar.photo.heading.line1': 'Just show up.',
  'calendar.photo.heading.line2': 'Come home with hundreds of photos.',
  'calendar.photo.sub':
    'One professional photographer with 10+ years of experience guides and drives every trip — just show up and shoot.',
  'calendar.photo.feature.1.title': 'Professional photographer',
  'calendar.photo.feature.1.desc': 'On every single trip, every group, no add-on fee',
  'calendar.photo.feature.2.title': 'Guides and drives',
  'calendar.photo.feature.2.desc': 'Your Trip Leader shoots and drives — 10+ years behind the lens',
  'calendar.photo.feature.3.title': 'High-res photos to keep',
  'calendar.photo.feature.3.desc': 'Full-resolution files, ready to post the same trip',
  'calendar.trips.badge': 'Open for booking',
  'calendar.banner.title': 'Every trip includes a photographer',
  'calendar.banner.sub': 'One pro photographer guides and drives the whole way',
  'calendar.empty': 'No trips in this month',
  'calendar.moreDestinations': 'More destinations',
  'calendar.weekday.mon': 'Mon',
  'calendar.weekday.tue': 'Tue',
  'calendar.weekday.wed': 'Wed',
  'calendar.weekday.thu': 'Thu',
  'calendar.weekday.fri': 'Fri',
  'calendar.weekday.sat': 'Sat',
  'calendar.weekday.sun': 'Sun',
  'gallery.empty': 'No gallery photos yet',
  'gallery.emptyCategory': 'No photos in this category',
  'gallery.exampleAlbum': 'Example album from Saen & team',
  'gallery.inspiration': 'Inspiration',
  'gallery.authenticity':
    'Every photo here is real — shot by our own photographers on real Trip2Talk trips. No stock images.',
  'photoGuide.back': 'Back to Photo Guide',
  'photoGuide.hub.badge': "Let's Learn and Practice",
  'photoGuide.hub.title': 'Photo Guide',
  'photoGuide.hub.subtitle': 'Guides for posing, camera, mobile — and NZ visa.',
  'photoGuide.readGuide': 'Read guide →',
  'photoGuide.hub.albumTitle': 'Photos from Saen',
  'photoGuide.hub.albumSub': 'Curated shots from past trips — drag or browse the slideshow below.',
  'photoGuide.hub.dragHint': '↔ Drag to browse the album',
  'photoGuide.swipeMore': 'Swipe for more →',
  'photoGuide.fromTheRoad': 'From the road',
  'photoGuide.posing.eyebrow': 'Photo Guide · Posing & Styling',
  'photoGuide.posing.title': 'Posing & Styling Guide',
  'photoGuide.posing.sub':
    'For trip customers who love being in front of the camera. Browse the album, then try our photographers’ favorite poses and seasonal color guide.',
  'photoGuide.posing.posesTitle': 'Photographer-approved poses',
  'photoGuide.posing.seasonTitle': 'What to wear, by season',
  'photoGuide.posing.seasonSub':
    'Matched to real Trip2Talk trips, so your outfit works with the landscape you’ll shoot.',
  'photoGuide.posing.quote':
    '“Don’t try to be a model — try to look like you’re having the best day of your trip. That’s the photo people actually stop scrolling for.”',
  'photoGuide.posing.quoteBy': 'Trip2Talk lead photographer',
  'photoGuide.camera.eyebrow': 'Photo Guide · Camera Settings',
  'photoGuide.camera.title': 'Camera Settings Guide',
  'photoGuide.camera.sub':
    'A starting-point cheat-sheet for beginners with a DSLR or mirrorless — morning light through stars, Milky Way and aurora on our NZ & Tasmania trips.',
  'photoGuide.camera.examples': "Example shots from Saen's trips",
  'photoGuide.camera.table.scene': 'Time / scene',
  'photoGuide.camera.table.aperture': 'Aperture (f)',
  'photoGuide.camera.table.shutter': 'Shutter',
  'photoGuide.camera.table.iso': 'ISO',
  'photoGuide.camera.table.notes': 'Notes',
  'photoGuide.camera.disclaimer':
    'Starting points only — adjust for your specific lens and camera’s low-light performance.',
  'photoGuide.camera.gear': 'Beginner gear checklist',
  'photoGuide.camera.metering.title': 'Metering Mode',
  'photoGuide.camera.metering.intro':
    "Choosing the right metering mode changes how your camera reads light. Here are the 5 you'll actually use.",
  'photoGuide.camera.metering.bestFor': 'Best for',
  'photoGuide.camera.metering.menu': 'Menu path',
  'photoGuide.camera.metering.swipe': 'Swipe for more modes →',
  'photoGuide.mobile.eyebrow': 'Photo Guide · Mobile Photography',
  'photoGuide.mobile.title': 'Mobile Photography Guide',
  'photoGuide.mobile.sub':
    'No extra gear needed — simple landscape and portrait techniques any trip customer can use with just their phone.',
  'photoGuide.mobile.landscape': 'Landscape',
  'photoGuide.mobile.portrait': 'Portrait / People',
  'photoGuide.mobile.angles.eyebrow': 'On location',
  'photoGuide.mobile.angles.title': 'Angles to Try',
  'photoGuide.mobile.angles.intro':
    "Before we reach each spot, know these 8 angles — our photographer will call them out, and you'll already know what to do.",
  'photoGuide.mobile.angles.tip': 'Tip',
  'photoGuide.mobile.angles.cta.eyebrow': 'Recommended trips',
  'photoGuide.mobile.angles.cta.title': 'Where should you shoot this?',
  'photoGuide.mobile.angles.cta.sub':
    'Pick the trip that matches the style you just read about — our photographers take you straight to the best spots.',
  'photoGuide.mobile.angles.cta.button': 'Find your trip →',
  'photoGuide.follow': 'Follow Trip2Talk',
  'photoGuide.nzVisa.eyebrow': 'Photo Guide · NZ Visa',
  'photoGuide.nzVisa.title':
    'New Zealand Visitor Visa — What Thai Passport Holders Need to Know',
  'photoGuide.nzVisa.sub':
    'Thai passport holders need a full NZ Visitor Visa (not the simplified NZeTA) to enter New Zealand.',
  'photoGuide.nzVisa.body':
    'Requirements typically include a completed application, passport, proof of sufficient funds for your stay, a return/onward ticket, and a clear travel purpose. Exact fund requirements and required documents can change and depend on individual circumstances — always check the current list on the official Immigration New Zealand website before applying. Your Trip2Talk itinerary can be used as supporting evidence of your travel plan — ask our team for a copy. If you’d like our team to help with the online visa application, our service fee is $100 AUD plus the actual visa cost.',
  'photoGuide.nzVisa.processTitle': 'What the process looks like',
  'photoGuide.nzVisa.process':
    'The Visitor Visa process involves an online application, document upload, and processing time that varies. We recommend starting the process at least 6-8 weeks before departure. Full current steps and document checklists are on the official Immigration New Zealand website (link above).',
  'photoGuide.nzVisa.disclaimer':
    'Fees and requirements change — always confirm current details on the official Immigration New Zealand website before applying.',
  'photoGuide.nzVisa.officialCta': 'Official site →',
  'photoGuide.nzVisa.videoTitle': 'Watch: Step-by-step visa application walkthrough (Thai)',
  'photoGuide.nzVisa.videoCredit': 'Video by Gograph Journey on YouTube.',
  'photoGuide.nzVisa.videoNote':
    'This is a helpful community tutorial, not an official government guide — always cross-check with the official Immigration New Zealand website.',
  'favorites.saved': 'saved',
  'favorites.savedTripsLabel': 'saved trips',
  'trips.suggested': 'You might also like',
  'account.guestBadge': 'Trip2Talk Guest',
  'account.guestSub': 'Guest booking — no account login required',
  'account.language': 'Language',
  'about.positioning': 'Who we are',
  'about.page.eyebrow': 'Our story',
  'about.page.title': 'About Trip2Talk',
  'about.hero.heading': "We're photographers — you're the subject",
  'about.hero.story':
    "We're not a tour company. Every Trip2Talk trip is a photography package first, a trip second — nature as your studio at golden hour, blue hour, and aurora windows, with one professional photographer who guides and drives you the whole way. Small groups (max 6), and we teach you how to get the shot yourself so you leave with stunning photos and new skills.",
  'about.hero.stat.trips': 'Trips',
  'about.hero.stat.photographers': 'Photographers',
  'about.hero.stat.travelers': 'Travelers',
  'about.saen.bio':
    "Hello — I'm Saen. My journey behind the lens began right here in Sydney, teaching myself the art of landscape photography. That shared passion for capturing the world eventually led me to found Trip2Talk alongside a group of friends who love photography as much as I do.\n\nSince 2019, I've expanded my craft into high-end wedding and portrait photography. I've had the honor of capturing the love stories of over 100 couples, blending raw emotion with Australia's most breathtaking landscapes.\n\nToday, I bring those two worlds together. I believe that nature is the widest, most spectacular studio in the world. That's exactly why I created this app and our exclusive private trips—to take Thais, both living in Australia and visiting from home, on a journey to capture masterpieces where you are the subject in the best light possible.",
  'about.awards.heading': 'Awards & Press',
  'about.awards.stat': '5× Bronze Award — Focus Awards 2016',
  'about.awards.cat.seascape': 'Seascape (×2)',
  'about.awards.cat.bw': 'Black & White (×1)',
  'about.awards.cat.creative': 'Creative (×2)',
  'about.awards.gallery': 'Award-winning photos',
  'about.awards.press.heading': 'Press',
  'about.awards.press.1.name': 'FOTOINFO Magazine',
  'about.awards.press.1.context': 'October 2014',
  'about.awards.press.2.name': 'Photo News (China)',
  'about.awards.press.2.context': 'Night-sky and star-trail photography feature',
  'about.awards.press.3.name': 'Thai Sawasdee',
  'about.awards.press.3.context': 'Sydney Opera House Vivid Festival feature, January 2023',
  'about.ploy.bio':
    "Hello — I'm Ploy. My journey with Trip2Talk actually began on the other side of the lens, as a guest on one of P'Saen's trips.\n\nI've always had a deep love for traveling, but experiencing a trip where every location was meticulously chosen for the perfect light and the most stunning, unseen angles completely blew me away. That shared passion for exploration quickly turned a guest into a partner.\n\nToday, as the Admin and Trip Coordinator, I work behind the scenes to ensure your journey is as magical as my very first one. From managing bookings to making sure you are 100% prepared before departure, I'm here to take care of every little detail so you can just pack your bags, enjoy the ride, and get those perfect shots.",
  'about.whatToKnow.title': 'What you should know',
  'about.whatToKnow.body':
    "We're not a traditional tour company — Trip2Talk is a Photo Trip service focused on photography-led travel. Accommodation is typically hostel, backpacker, or motel standard — clean and safe. Private room upgrades are available on request. Meals are not included.",
  'about.contact.studio': 'Studio',
  'about.contact.hours': 'Monday–Friday 10am–5pm',
  'about.contact.footer': 'ABN 81 951 461 769 · Chapter 99 Photography',
  'about.stats.heading.line1': 'About',
  'about.stats.heading.line2': 'our team',
  'about.stats.intro':
    'Trip2Talk is a photography-led travel brand for Thai communities in Australia — small groups, real photographers, and journeys worth remembering.',
  'about.stats.1.label': 'Trips',
  'about.stats.1.desc': 'Curated small-group photo trips across Australia & NZ',
  'about.stats.2.label': 'Small Group',
  'about.stats.2.desc': 'Every trip stays intimate — no big-bus tours',
  'about.stats.3.label': 'Photographers',
  'about.stats.3.desc': 'Professional local photographers on every trip',
  'about.destinations': 'Where we go',
  'about.oshc': 'OSHC & visa support',
  'about.contact': 'Contact',
  'about.crew': 'Meet Saen',
  'about.tips': 'Insider Tips — Aurora Hunting',
  'waiver.title': 'Waiver & Consent',
  'waiver.signName': 'Type your full name as digital signature',
  'waiver.alreadySubmitted': 'Waiver already submitted',
  'quote.title': 'Written quotation — extra trip days',
  'quote.subtitle': 'Pay the full quoted amount at least 10 days before departure.',
  'quote.extraDays': 'Extra days',
  'quote.price': 'Amount due (price difference)',
  'quote.deadline': 'Payment deadline',
  'quote.note': 'What the extra days include',
  'quote.payNow': 'Pay now',
  'quote.payFull': 'Pay the full quoted amount by the deadline. Partial payment is not accepted.',
  'quote.noOnSite':
    'If unpaid by this deadline the extension is cancelled automatically. The trip stays at the originally booked number of days — no on-site negotiation.',
  'quote.expired':
    'This quotation expired unpaid. The extra days are cancelled. Your trip stays at the originally booked duration.',
  'quote.cancelled': 'This quotation was cancelled by Trip2Talk staff.',
  'quote.paid': 'Payment received. Your trip is extended by the quoted extra days.',
  'quote.payidHint':
    'Transfer the FULL quoted amount via PayID. Put your booking reference in the transfer description, then message Trip2Talk with the slip.',
  'quote.invalid': 'This quotation link is invalid. Ask Trip2Talk staff for a new link.',
  'quote.loading': 'Loading quotation…',
  'quote.afterpay': 'Pay with card / Afterpay (Square)',
  'safety.title': 'Safety Info',
  'safety.subtitle': 'For your guide in an emergency — keep it short.',
  'safety.emergencyName': 'Emergency contact name',
  'safety.emergencyPhone': 'Emergency contact phone',
  'safety.allergies': 'Allergies',
  'safety.allergies.ph': 'e.g. peanuts, none',
  'safety.medical': 'Medical conditions',
  'safety.medical.ph': 'e.g. asthma, none',
  'safety.insuranceProvider': 'Travel insurance provider',
  'safety.insuranceProvider.ph': 'Company name',
  'safety.insurancePolicy': 'Policy number',
  'safety.insurancePolicy.ph': 'Policy / member no.',
  'safety.otherNotes': 'Anything else we should know',
  'safety.otherNotes.ph': 'e.g. cannot swim, fear of heights, mobility needs',
  'safety.emergencyRequired': 'Emergency contact name and phone are required',
  'safety.insuranceType': 'Insurance type',
  'safety.oshcMembership': 'OSHC membership number',
  'safety.oshcRiskRequired': 'Please acknowledge the OSHC repatriation risk',
  'safety.travelProvider': 'Travel insurance provider',
  'safety.travelPolicy': 'Travel insurance policy number',
  'safety.flightToggle': 'Book flights on my behalf',
  'safety.flightNzNote':
    'Passport & nationality required for NZ flights only — not needed for AU domestic.',
  'safety.flightFirst': 'Legal first name (passport)',
  'safety.flightLast': 'Legal last name (passport)',
  'safety.flightDob': 'Date of birth',
  'safety.flightPassport': 'Passport number',
  'safety.flightNationality': 'Nationality',
  'safety.flightFf': 'Frequent flyer number (optional)',
  'confirm.title': 'Confirmation Summary',
  'confirm.subtitle': 'Your booking checklist — no tax invoice here.',
  'confirm.noInvoice':
    'No tax invoice included here — sent separately per payment.',
  'confirm.nextTitle': 'What happens next',
  'confirm.next.1': 'Transfer your deposit via PayID and send the slip on Facebook.',
  'confirm.next.card.1':
    'Your card deposit was received via Square. No PayID transfer or slip is needed.',
  'confirm.next.card.pending':
    'Pay the deposit with card via Square — do not send a PayID slip for this booking.',
  'confirm.next.afterpay.1':
    'Your Afterpay payment was received via Square. Afterpay collects remaining instalments on its own schedule. No PayID transfer is needed.',
  'confirm.next.card.remaining':
    'Remaining trip balance: {amount} (deposit credited; the 2% card surcharge is not trip credit).',
  'confirm.next.2': 'We confirm your seat and add you to the trip group chat.',
  'confirm.next.3': 'Before departure, check Trip Prep for packing and meeting point.',
  'confirm.check.deposit': 'Deposit paid',
  'confirm.check.waiver': 'Waiver signed',
  'confirm.check.safety': 'Safety info on file',
  'confirm.check.facebook': 'Message us on Facebook',
  'confirm.download': 'Download summary (PNG)',
  'confirm.email': 'Open Gmail to share',
  'confirm.open': 'Open confirmation summary',
  'staff.safety.quickView': 'Trip-day safety',
  'staff.safety.none': 'No safety notes',
  'staff.safety.allergies': 'Allergies',
  'staff.safety.medical': 'Medical',
  'staff.safety.insurance': 'Insurance',
  'staff.safety.notes': 'Notes',
  'staff.payments.title': 'Customer payments',
  'staff.payments.search': 'Search by customer name',
  'staff.payments.progress': 'Installment progress',
  'staff.payments.add': 'Add installment',
  'staff.payments.markPaid': 'Mark paid',
  'staff.income.title': 'Income (paid installments)',
  'lang.toggle': 'ไทย',
  'validation.email': 'Enter a valid email address',
  'validation.phone': 'Use Australian mobile format: 04XX XXX XXX',
  'validation.required': 'This field is required',
  'validation.waiverClauses': 'Please accept all waiver clauses',
  'booking.rlsError': 'Booking could not be saved. Please contact Trip2Talk on Messenger.',
  'booking.seatsFull': 'This trip is full — no seats left. Please choose another date or trip.',
  'pin.locked': 'Too many attempts. Try again in',
  'pin.invalid': 'Invalid PIN',
  'pin.connection': 'Connection error',
  'pin.welcome': 'Welcome back!',
  'toast.bookingSuccess': 'Booking submitted successfully!',
  'toast.bookingFailed': 'Booking failed. Please try again.',
  'toast.paymentUpdated': 'Payment status updated',
  'toast.paymentFailed': 'Could not update payment status',
  'contact.findUs': 'Find us',
  'contact.facebook': 'Facebook',
  'contact.facebook.sub': 'Follow us here',
  'contact.messenger': 'Messenger',
  'contact.messenger.sub': 'Chat with us',
  'contact.email': 'Email',
  'contact.email.sub': 'Send us a message',
  'contact.phone': 'Call',
  'contact.phone.sub': '0452 044 382',
  'contact.line': 'Line',
  'contact.line.sub': 'Add us on Line',
  'contact.googleReviews': 'Google Reviews',
  'contact.googleReviews.sub': 'See our reviews',
  'footer.tagline.line1': 'Private photo journeys,',
  'footer.tagline.line2': 'led by real photographers.',
  'footer.social.label': 'Stay in touch!',
  'footer.lucky.text': 'Book now!',
  'footer.nav.title1': 'Navigation',
  'footer.nav.title2': 'Info',
  'footer.nav.title3': 'Contact',
  'footer.info.terms': 'Terms of Service',
  'footer.info.privacy': 'Privacy Policy',
  'footer.info.cancellation': 'Cancellation Policy',
  'footer.info.payment': 'Payment Methods',
  'footer.info.help': 'Help & Support',
  'footer.info.contact': 'Contact Us',
  'footer.info.portal': 'Staff Portal',
  'footer.bottom.cta.line1': 'Have a question?',
  'footer.bottom.cta.line2': 'Message us on FB Messenger for more details.',
  'footer.subscribe.placeholder': 'Enter your email',
  'footer.subscribe.button': 'Open Trip2Talk on Facebook',
  'footer.subscribe.toast': "Thanks! We'll be in touch.",
  'footer.copyright': '© 2025 Trip2Talk. All rights reserved.',
  'nav.discover': 'Discover',
  'nav.experience': 'Experience',
  'nav.packages': 'Packages',
  'nav.thePro': 'The Pro',
  'nav.appTabs': 'App tabs',
  'discover.hello': 'Hi traveler,',
  'discover.helloNamed': 'Hi {name},',
  'discover.headline': '101 Frames',
  'discover.tagline': "Light we've already caught",
  'discover.credit': 'By Saen · 10 years travel photography',
  'discover.spotCount': 'Spot {x}/101',
  'discover.search': 'Search a spot or style',
  'discover.filter': 'Filter spots',
  'discover.chip.all': 'All',
  'discover.chip.aurora': 'Aurora',
  'discover.chip.portrait': 'Portrait',
  'discover.chip.nature': 'Nature',
  'discover.chip.landscape': 'Landscape',
  'discover.chip.coastal': 'Coastal',
  'discover.chip.night': 'Night',
  'discover.masterpiece': "Today's Masterpiece",
  'discover.nearby': 'Featured spots',
  'discover.seeAll': 'See all',
  'discover.latest': "Saen's latest work",
  'discover.mapTeaser': 'Explore spots near you · {n} spots',
  'discover.mapTeaserSub': '{n} จุด · แผนที่มุมงามทั้งหมด',
  'discover.loadMore': 'Load more spots',
  'discover.cta':
    'Want this shot without driving yourself? Let our photographer take you there.',
  'discover.ctaLead': 'Want this shot without driving yourself?',
  'discover.ctaBold': 'Let our photographer take you there.',
  'discover.feedCta.trip': 'Let our photographer take you there',
  'discover.feedCta.allTrips': 'See all trips',
  'discover.back': 'Back',
  'discover.favorite': 'Save favorite',
  'discover.unfavorite': 'Remove favorite',
  'discover.openSpot': 'Open spot',
  'discover.emptyTitle': 'No spots match',
  'discover.emptyBody': 'Try another chip or clear your search to see more places to shoot.',
  'discover.clearFilters': 'Clear filters',
  'hero.playVideo': 'Play hero video',
  'spot.back': 'Back',
  'spot.bestTime': 'Best time to shoot',
  'spot.morning': 'Morning',
  'spot.evening': 'Evening',
  'spot.night': 'Night',
  'spot.access': 'How to get there',
  'spot.privateCar': 'Private car',
  'spot.publicTransport': 'Public transport',
  'spot.gear': 'Gear for beginners',
  'spot.gearLandscape': 'Landscape',
  'spot.gearPortrait': 'Portrait',
  'spot.openMaps': 'Open in Google Maps',
  'spot.cta': 'Join a Trip2Talk trip to this spot',
  'spot.ctaSoon': 'Trip package link coming soon — Saen is confirming the tour code.',
  'spot.missing': 'This photo spot is not in the library yet.',
  'spot.librarySoon': 'Full timing, access, and gear tips for this frame are coming soon.',
  'spot.drone': 'Drone rules',
  'spot.droneAllowed': 'Drone allowed',
  'spot.droneRestricted': 'Drone restricted',
  'spot.droneProhibited': 'Drone prohibited — legal ban',
  'spots.title': 'Photo Spots',
  'spots.subtitle': '{n} curated photography locations',
  'spots.viewMap': 'Map',
  'spots.viewList': 'List',
  'spots.sortNearest': 'Nearest (Sydney)',
  'spots.sortPopular': 'Popular',
  'spots.sortNewest': 'Newest',
  'spots.navigate': 'Navigate',
  'spots.tripCta': 'Go here with Trip2Talk',
  'spots.tips': 'Tips',
  'spots.cameraSettings': 'Camera settings',
  'spot.exampleShot': 'Example Shot',
  'experience.badge': 'Experience',
  'experience.title': 'Stories from the road',
  'experience.body':
    "Coming next — trip reels, day-by-day highlights, and guest moments from Saen's shoots.",
  'experience.back': 'Back to Discover',
}

const th: Map = {
  'nav.home': 'หน้าแรก',
  'nav.explore': 'สำรวจ',
  'nav.trips': 'ทริป',
  'nav.gallery': 'แกลเลอรี',
  'nav.calendar': 'ปฏิทิน',
  'nav.pricing': 'ราคา',
  'nav.about': 'เกี่ยวกับ',
  'nav.portal': 'พอร์ทัล',
  'nav.favorites': 'รายการโปรด',
  'nav.messages': 'ข้อความ',
  'nav.myTrip': 'ทริปของฉัน',
  'nav.account': 'บัญชี',
  'nav.photoGuide': 'คู่มือถ่ายภาพ',
  'nav.help': 'ช่วยเหลือ',
  'nav.backToApp': 'กลับหน้าแอป',
  'btn.bookNow': 'จองเลย',
  'btn.exploreTrips': 'ดูทริปทั้งหมด',
  'btn.viewTrip': 'ดูทริป',
  'btn.comingSoon': 'เร็วๆ นี้',
  'btn.tripCancelled': 'ทริปนี้งดจัดแล้ว',
  'btn.submit': 'ส่งการจอง',
  'btn.copy': 'คัดลอก',
  'btn.copied': 'คัดลอกแล้ว!',
  'form.name': 'ชื่อ',
  'form.nameTh': 'ชื่อ (ไทย)',
  'form.nameEn': 'ชื่อ (อังกฤษ)',
  'form.firstName': 'ชื่อ (First name)',
  'form.lastName': 'นามสกุล (Last name)',
  'form.email': 'อีเมล',
  'form.phone': 'เบอร์โทร',
  'form.passport': 'เลขหนังสือเดินทาง / เลขบัตรนักเรียน',
  'form.dietary': 'ข้อจำกัดอาหาร',
  'form.medical': 'โรคประจำตัว',
  'form.oshcProvider': 'ผู้ให้บริการ OSHC',
  'form.oshcExpiry': 'วันหมดอายุ OSHC',
  'form.dob': 'วันเดือนปีเกิด (ตรงกับพาสปอร์ต)',
  'form.emergencyName': 'ชื่อผู้ติดต่อฉุกเฉิน',
  'form.emergencyPhone': 'เบอร์โทรผู้ติดต่อฉุกเฉิน',
  'booking.selectTrip': 'เลือกทริป',
  'booking.deposit': 'มัดจำ',
  'booking.payment': 'ชำระ PayID',
  'booking.confirmation': 'จองสำเร็จแล้ว!',
  'booking.summary': 'สรุปทริป',
  'booking.reference': 'เลขที่การจอง',
  'booking.uploadSlip': 'อัปโหลดสลิป',
  'booking.success': 'Booking Confirmed!',
  'booking.waiverRequired': 'กรุณาลงนาม waiver ก่อนจอง',
  'common.loading': 'กำลังโหลด…',
  'common.error': 'เกิดข้อผิดพลาด กรุณาลองใหม่',
  'common.success': 'สำเร็จ',
  'common.retry': 'ลองอีกครั้ง',
  'common.required': 'จำเป็น',
  'common.seatsRemaining': 'ที่นั่งเหลือ',
  'common.fromPrice': 'เริ่มต้น',
  'common.full': 'เต็ม',
  'common.aurora': 'ทริปล่าแสงใต้',
  'common.standard': 'มาตรฐาน',
  'common.private': 'ส่วนตัว',
  'common.all': 'ทั้งหมด',
  'common.oneday': 'วันเดียว',
  'common.overnight': 'ค้างคืน',
  'common.multiday': 'หลายวัน',
  'common.clearSearch': 'ล้างคำค้นหา',
  'home.stats.trips': '13 ทริป',
  'home.stats.group': 'กลุ่มเล็ก 100%',
  'home.stats.photographers': 'ช่างภาพท้องถิ่น',
  'home.stats.tripsLabel': 'ทริป',
  'home.stats.groupLabel': 'ขนาดกลุ่ม',
  'home.stats.photographersLabel': 'ช่างภาพ',
  'home.hero.badge': 'ทริปถ่ายภาพพร้อมช่างภาพมืออาชีพ',
  'home.hero.title.line1': 'ทริปถ่ายภาพ',
  'home.hero.title.line2': 'ที่คุณจะไม่มีวันลืม',
  'home.hero.en.line1': 'Capture Moments',
  'home.hero.en.line2': 'Worth Showing Off',
  'home.hero.th.line1':
    '\u0E2D\u0E2D\u0E01\u0E44\u0E1B\u0E40\u0E01\u0E47\u0E1A\u0E20\u0E32\u0E1E', // ออกไปเก็บภาพ
  'home.hero.th.line2':
    '\u0E17\u0E35\u0E48\u0E17\u0E38\u0E01\u0E04\u0E19\u0E2D\u0E22\u0E32\u0E01\u0E14\u0E39', // ที่ทุกคนอยากดู
  'home.hero.subtitle':
    'ทริปถ่ายภาพทั่วออสเตรเลียและนิวซีแลนด์ จองครบ จบทุกขั้นตอน มีช่างภาพมืออาชีพประสบการณ์กว่า 10 ปี เป็นทั้ง Trip Leader และคนขับพาคุณไปตลอดทริป',
  'home.promo.eyebrow': 'Learn and Practice',
  'home.promo.title': 'ใหม่! คู่มือถ่ายภาพ — ท่าโพส กล้อง และมือถือ',
  'trips.title': 'เลือกทริปของคุณ',
  'trips.subtitle': 'กลุ่มเล็ก มีช่างภาพมืออาชีพทุกทริป',
  'trips.empty': 'ยังไม่มีทริปในหมวดนี้ — กลับมาเช็คใหม่เร็วๆ นี้',
  'trips.allList': 'ทริปทั้งหมด',
  'trips.search': 'ค้นหาจุดหมาย',
  'trips.search.empty': 'ไม่พบทริปที่ตรงกับคำค้นหา',
  'trips.going': 'เจอเพื่อนร่วมทริป',
  'trips.going.note': 'เข้ากลุ่มแชท Facebook — รายชื่อผู้ร่วมทริปจริงจะมาทีหลัง',
  'trips.cat.popular': 'ยอดนิยม',
  'trips.cat.desert': 'ทะเลทราย',
  'trips.cat.flagship': 'เรือธง',
  'trips.cat.aurora': 'ล่าแสงใต้',
  'trips.cat.influencer': 'อินฟลู',
  'trips.seatsLeft': 'เหลือ',
  'trips.seatsFull': 'เต็ม',
  'trips.priceTba': 'ราคารอประกาศ',
  'detail.tab.details': 'รายละเอียด',
  'detail.tab.itinerary': 'เส้นทาง',
  'detail.tab.reviews': 'รีวิว',
  'detail.stat.duration': 'ระยะเวลา',
  'detail.stat.seats': 'ที่นั่ง',
  'detail.stat.perPerson': 'ต่อคน',
  'detail.stat.destination': 'ปลายทาง',
  'detail.stat.group': 'ขนาดกลุ่ม',
  'detail.stat.photographer': 'ช่างภาพมืออาชีพ',
  'detail.stat.photographerSub': 'ทุกทริป',
  'detail.highlights': 'ไฮไลท์',
  'detail.includes': 'รวมในราคา',
  'detail.excludes': 'ไม่รวม',
  'detail.accommodation': 'ที่พัก',
  'detail.visa': 'วีซ่า',
  'detail.visaGuide': 'อ่านคู่มือขอวีซ่าด้วยตัวเอง →',
  'detail.prep': 'เตรียมตัวก่อนเดินทาง',
  'detail.photoGuide': 'อ่านคู่มือถ่ายภาพก่อนออกเดินทาง',
  'detail.swipePhotos': '↔ ปัดดูรูปเพิ่มเติม',
  'detail.moreTrips': 'ทริปแนะนำเพิ่มเติม',
  'detail.reviews.title': 'รีวิวจากลูกทริป',
  'detail.reviews.body':
    'เรายังไม่ลงรีวิวในเว็บ — อ่านคอมเมนต์และรูปจากลูกทริปจริงได้ที่เพจ Facebook ของเรา',
  'detail.reviews.cta': 'ดูรีวิวบน Facebook',
  'detail.fromPrice': 'เริ่มต้น',
  'home.hero.destination.tasmania': 'แทสเมเนีย',
  'home.hero.destination.uluru': 'อูลูรู',
  'home.hero.destination.sydney': 'ซิดนีย์',
  'home.hero.destination.newZealand': 'นิวซีแลนด์',
  'home.category.title': 'เลือกทริปที่ใช่',
  'home.category.viewPrefix': 'ดูทริป',
  'home.cta.title.line1': 'พร้อมสำหรับทริปถ่ายภาพ',
  'home.cta.title.line2': 'ครั้งต่อไปหรือยัง?',
  'home.cta.subtitle': 'กลุ่มเล็ก ช่างภาพจริง ทริปที่คุณจะไม่มีวันลืม',
  'home.faq.title': 'คำถามที่พบบ่อย',
  'home.faq.q1': 'ราคาทริปรวมอะไรบ้าง?',
  'home.faq.a1':
    'รถส่วนตัวพร้อมคนขับ, ช่างภาพมืออาชีพตลอดทริป, น้ำดื่ม และค่าเข้าอุทยาน/สถานที่ตามที่ระบุ ไม่รวมตั๋วเครื่องบิน อาหาร และประกันการเดินทาง เว้นแต่จะระบุไว้ในหน้าทริปนั้นๆ',
  'home.faq.q2': 'ต้องมีประกัน OSHC หรือประกันการเดินทางไหม?',
  'home.faq.a2':
    'แนะนำอย่างยิ่งให้มี และผู้ถือวีซ่านักเรียนต้องยืนยันว่า OSHC ของตัวเองครอบคลุมการเดินทางในประเทศ Trip2Talk ไม่ใช่ประกัน — ดูรายละเอียดเต็มในเอกสาร waiver',
  'home.faq.q3': 'กลุ่มขนาดเท่าไหร่?',
  'home.faq.a3':
    'เน้นกลุ่มเล็กโดยตั้งใจ — ปกติ 4-6 คนต่อทริป บางทริปพรีเมียมสามารถจัดแบบส่วนตัว 2-3 คนได้ในราคาที่สูงขึ้น เช็คในหน้าทริปนั้นๆ',
  'home.faq.q4': 'ขอห้องพักส่วนตัวได้ไหม?',
  'home.faq.a4':
    'ทริปมาตรฐานพักแบบห้องรวม (Dormitory) อัปเกรดเป็นห้องส่วนตัวได้ในเกือบทุกทริปโดยจ่ายเพิ่มต่อคืน — ทักแชทมาก่อนจองเพื่อจัดการให้',
  'home.faq.q5': 'ถ้าไม่เห็นแสงใต้หรือทางช้างเผือกล่ะ?',
  'home.faq.a5':
    'การเห็นแสงใต้หรือทางช้างเผือกขึ้นอยู่กับธรรมชาติ — ท้องฟ้าโปร่ง กิจกรรมสุริยะ (KP index) และไม่มีแสงรบกวน เราเลือกจุดและเวลาที่ดีที่สุดให้แล้ว แต่ไม่สามารถการันตีได้ และไม่มีการคืนเงินหากสภาพอากาศไม่เป็นใจ',
  'home.faq.q6': 'จ่ายเงินยังไง แล้วถ้าต้องยกเลิกล่ะ?',
  'home.faq.a6':
    'จ่ายมัดจำเพื่อล็อคที่นั่ง แล้วจ่ายส่วนที่เหลือก่อนวันเดินทาง ถ้าลูกค้ายกเลิกเอง จะไม่คืนเงินสด: แจ้งล่วงหน้า 10 วันขึ้นไปเลื่อนทริปหรือเก็บเป็นเครดิต, 3–9 วันโอนสิทธิ์ให้ผู้อื่นได้, 0–2 วันหรือไม่มาไม่คืนเงินรวมมัดจำ ถ้า Trip2Talk ยกเลิกเพราะจำนวนคนไม่ถึงขั้นต่ำ สภาพอากาศ หรือจัดทริปไม่ได้ ลูกค้าเลือกได้ระหว่างรับเงินคืนเต็มจำนวนที่จ่ายแล้วหรือเก็บเป็นเครดิต เงื่อนไขนี้ใช้กับการจองที่ทำตั้งแต่ [วันที่เผยแพร่] เป็นต้นไป การจองก่อนหน้านั้นใช้เงื่อนไขที่ได้รับตอนจอง ดูหน้าการยกเลิก',
  'home.featured': 'ทริปแนะนำ',
  'home.how.title': 'Trip2Talk ทำงานยังไง',
  'home.how.subtitle': 'ตั้งแต่เลือกวันเดินทาง จนได้รับรูปคืน — ครบทุกขั้นตอนที่นี่',
  'home.how.step1.title': 'เลือกทริปและวันเดินทาง',
  'home.how.step1.desc': 'ดูวันออกทริปจริง เช็คที่นั่งว่าง แล้วเลือกปลายทางที่ใช่สไตล์คุณ',
  'home.how.step2.title': 'มัดจำล็อคที่นั่ง',
  'home.how.step2.desc': 'โอนมัดจำผ่าน PayID ไม่ต้องสมัครสมาชิก ไม่ต้องโหลดแอป แค่โอนผ่านแอปธนาคาร',
  'home.how.step3.title': 'ออกเดินทางกับกลุ่ม',
  'home.how.step3.desc': 'พบกลุ่มเล็กและช่างภาพในวันเดินทาง รูปที่แต่งแล้วจะส่งให้หลังทริปจบ',
  'home.how.mock.status': 'ยืนยันมัดจำแล้ว',
  'home.positioning.title': 'เราไม่ใช่บริษัททัวร์',
  'home.positioning.subtitle': 'เราคือช่างภาพ และคุณคือนางเอกของเฟรม',
  'home.positioning.body':
    'ทุกทริปของ Trip2Talk คือแพ็กเกจถ่ายภาพเป็นหลัก การท่องเที่ยวเป็นเรื่องรอง เราพาคุณไปแต่ละโลเคชันในช่วงแสงที่สวยที่สุด ไม่ว่าจะเป็นโกลเด้นอาวร์ บลูอาวร์ หรือช่วงแสงออโรร่า พร้อมช่างภาพมืออาชีพหนึ่งคนที่เป็นทั้ง Trip Leader และคนขับตลอดทริป ระหว่างทางเราจะสอนวิธีถ่ายภาพให้คุณทำเองได้ด้วย กลับบ้านไปพร้อมทั้งภาพสวยๆ และสกิลใหม่ นี่ไม่ใช่ทริปเที่ยวทั่วไปที่แค่แถมถ่ายรูป แต่คือทริปถ่ายภาพที่ออกแบบมาเพื่อภาพของคุณโดยเฉพาะ',
  'home.positioning.note':
    'หมายเหตุ: ทริปของเราเป็นที่นิยมมากสำหรับคนที่อยากรู้สึกเหมือนเป็นนางแบบในเซ็ตถ่ายภาพจริง ไม่ใช่แค่นักท่องเที่ยวถือมือถือถ่ายรูป',
  'home.positioning.badge': 'Photo Trip · Trip2Talk',
  'home.positioning.social': 'ลูกค้าจริง ถ่ายจริง',
  'home.positioning.pillar1.title': 'กลุ่มเล็ก ดูแลทั่วถึง',
  'home.positioning.pillar1.desc':
    'ทริปละ 4-5 คน ไม่ต้องรอคิวถ่ายรูปนาน ทุกคนได้เวลากับกล้องเต็มที่',
  'home.positioning.pillar2.title': 'ตามล่าแสงจริง',
  'home.positioning.pillar2.desc':
    'เราวางแผนตามโกลเด้นอาวร์และบลูอาวร์ เพราะเป็นช่วงที่ทุกที่สวยที่สุดจริงๆ',
  'home.positioning.pillar3.title': 'รูปที่เก็บไว้ดูได้จริง',
  'home.positioning.pillar3.desc':
    'รูปคุณภาพดี แต่งแล้ว ที่อยากเปิดดูซ้ำ ไม่ใช่แค่โฟลเดอร์รูปมือถือ',
  'home.positioning.cta.trips': 'ดูทริปของเรา →',
  'home.positioning.cta.gallery': 'ดูตัวอย่างผลงาน',
  'home.positioning.readStory': 'อยากรู้เพิ่มว่าเราต่างจากทัวร์ทั่วไปยังไง? อ่านเรื่องราวของเรา →',
  'home.positioning.stat.trips': 'ทริป',
  'home.positioning.stat.photographers': 'ช่างภาพ',
  'home.positioning.stat.travelers': 'นักเดินทาง',
  'home.positioning.stat.spots': 'พิกัดถ่ายภาพ',
  'about.notTour.title': 'เราไม่ใช่บริษัททัวร์',
  'about.notTour.body':
    'Trip2Talk คือแพ็กเกจถ่ายภาพเป็นหลัก — ธรรมชาติคือสตูดิโอในช่วงแสงที่สวยที่สุดของแต่ละโลเคชัน พร้อมช่างภาพมืออาชีพหนึ่งคนที่เป็นทั้ง Trip Leader และคนขับ และเราจะสอนให้คุณถ่ายเองได้ด้วย นี่ไม่ใช่ทริปเที่ยวที่แค่แถมถ่ายรูป',
  'home.showcase.title': 'ทริปจริง รูปจริง',
  'home.showcase.subtitle': 'ตัวอย่างทริปที่เปิดจองอยู่ตอนนี้',
  'home.showcase.cta': 'ดูทริปทั้งหมด',
  'favorites.subtitle': 'บันทึกไว้ในเครื่องนี้ — ไม่ต้องมีบัญชี',
  'favorites.empty': 'ยังไม่มีทริปที่บันทึก กดหัวใจบนการ์ดทริปเพื่อเซฟไว้ที่นี่',
  'favorites.stale': 'บางรหัสทริปที่บันทึกไว้ไม่มีในรายการแล้ว ลบออกได้ด้านล่าง',
  'favorites.remove': 'ลบ',
  'favorites.add': 'บันทึกทริป',
  'myTrip.subtitle':
    'ใส่เลขที่การจองหรือรหัสทริป พร้อมอีเมลหรือเบอร์ที่ใช้ตอนจอง',
  'myTrip.refOrCode': 'เลขที่การจอง หรือรหัสทริป',
  'myTrip.contact': 'อีเมล หรือเบอร์โทร',
  'myTrip.or': 'หรือ',
  'myTrip.lookup': 'ค้นหาทริปของฉัน',
  'myTrip.notFound': 'ไม่พบการจองที่ตรงกับเลขที่และข้อมูลติดต่อ ลองตรวจสอบอีกครั้ง',
  'myTrip.rpcMissing':
    'ระบบค้นหายังไม่พร้อม (ยังไม่ได้ deploy Edge Function) ทัก Facebook พร้อมเลขที่การจองได้เลย',
  'myTrip.error.reference': 'กรุณาใส่เลขที่การจอง',
  'myTrip.error.contact': 'กรุณาใส่อีเมลหรือเบอร์โทร',
  'myTrip.error.email': 'รูปแบบอีเมลไม่ถูกต้อง',
  'myTrip.status': 'สถานะ',
  'myTrip.departure': 'วันเดินทาง',
  'myTrip.paid': 'ชำระแล้ว',
  'myTrip.balance': 'ยอดคงเหลือ',
  'myTrip.tripTotal': 'ราคารวมทริป',
  'myTrip.messageUs': 'ทัก Facebook เพื่อจัดไฟลต์ ผ่อนชำระ หรือจุดรับ',
  'home.features.title': 'ราคาทริป',
  'home.features.toggle.title': 'อยากได้กลุ่มส่วนตัวไหม?',
  'home.features.toggle.desc':
    'อัปเกรดเป็นที่นั่งกลุ่มส่วนตัว พร้อมโฟกัสช่างภาพและความยืดหยุ่นของเวลาในวันทริป',
  'home.features.price.unit': '/ คน',
  'home.features.price.note': 'ที่นั่งมาตรฐาน',
  'home.features.price.notePrivate': 'อัปเกรดส่วนตัว',
  'home.features.list.1': 'กลุ่มเล็กสูงสุด 6 คน',
  'home.features.list.2': 'ช่างภาพมืออาชีพทุกทริป',
  'home.features.list.3': 'รวมรถส่วนตัว',
  'home.features.list.4': 'ได้ชุดภาพแต่งหลังทริป',
  'home.features.duration': 'โดยทั่วไป 3D2N',
  'home.features.cta': 'จองทริป',
  'home.features.footer.title': 'Trip2Talk Pricing',
  'home.features.footer.sub': 'ราคา',
  'home.audience.title': 'ทริปนี้เหมาะกับใคร?',
  'home.audience.students': 'นักเรียนไทย',
  'home.audience.residents': 'PR & ผู้พำนัก',
  'home.audience.couples': 'คู่รัก',
  'home.audience.groups': 'กลุ่มเพื่อน',
  'pricing.compare': 'เปรียบเทียบ Standard vs Private',
  'pricing.standard.pax': '4–6 ท่าน',
  'pricing.standard.price': 'ราคาตามตาราง',
  'pricing.standard.desc': 'กลุ่มมาตรฐาน ราคาดีที่สุด รอครบจำนวนขั้นต่ำ',
  'pricing.standard.check.1': 'ราคาคุ้มค่าที่สุด',
  'pricing.standard.check.2': 'ช่างภาพมืออาชีพเหมือนกันทุกกลุ่ม',
  'pricing.standard.check.3': 'ออกเดินทางเมื่อครบกลุ่ม',
  'pricing.standard.cta': 'ดูทริปทั้งหมด',
  'pricing.private.badge': 'แนะนำ',
  'pricing.private.pax': '1–3 ท่าน',
  'pricing.private.price': 'ราคา Premium',
  'pricing.private.desc': 'รับประกันออกเดินทาง ยืดหยุ่นกำหนดการ',
  'pricing.private.check.1': 'รับประกันออกเดินทางแน่นอน ไม่ต้องรอครบกลุ่ม',
  'pricing.private.check.2': 'เลือกวันเดินทางเองได้',
  'pricing.private.check.3': 'ความเป็นส่วนตัวเต็มที่',
  'pricing.private.cta': 'จองทริปส่วนตัว',
  'pricing.page.subtitle': 'ตัวเลขเป็นตัวอย่าง — ราคาจริงดูได้ในแต่ละทริป',
  'pricing.mostPopular': 'ยอดนิยม',
  'pricing.audPerPerson': 'AUD / คน',
  'pricing.tier.day.title': 'ทริปวันเดียว',
  'pricing.tier.day.desc': 'ไม่กี่ชั่วโมง ช่างภาพมืออาชีพหนึ่งคน โลจิสติกส์น้อย',
  'pricing.tier.day.check.1': 'เซสชันถ่ายภาพ 3 ชม.',
  'pricing.tier.day.check.2': 'ช่างภาพมืออาชีพท้องถิ่น',
  'pricing.tier.day.check.3': 'รูปแก้ไม่จำกัด',
  'pricing.tier.day.check.4': 'ส่งอัลบั้มออนไลน์',
  'pricing.tier.day.cta': 'จองทริปวันเดียว',
  'pricing.tier.multi.title': 'ทริปหลายวัน',
  'pricing.tier.multi.desc': '3–4 วัน รวมรถและคนขับ ช่วยจัดการที่พัก',
  'pricing.tier.multi.check.1': 'ทุกอย่างในทริปวันเดียว',
  'pricing.tier.multi.check.2': 'รวมรถ SUV และคนขับ',
  'pricing.tier.multi.check.3': 'ช่วยจองที่พัก',
  'pricing.tier.multi.check.4': 'ค่าเข้าอุทยานและใบอนุญาต',
  'pricing.tier.multi.cta': 'จองทริปหลายวัน',
  'pricing.tier.flagship.title': 'ทริปเรือธง',
  'pricing.tier.flagship.desc': '6 วัน ช่วยประสานตั๋วบิน ทริปเข้มข้นที่สุด',
  'pricing.tier.flagship.check.1': 'ทุกอย่างในทริปหลายวัน',
  'pricing.tier.flagship.check.2': 'ช่วยจองตั๋วเครื่องบิน',
  'pricing.tier.flagship.check.3': 'ที่พัก 5+ คืน',
  'pricing.tier.flagship.check.4': 'ช่างภาพมืออาชีพดูแลตลอดทริป',
  'pricing.tier.flagship.cta': 'จองทริปเรือธง',
  'pricing.payid.title': 'ชำระด้วย PayID',
  'pricing.payid.body':
    'PayID คือการโอนเงินระหว่างธนาคารในออสเตรเลียแบบทันที — โอนจากแอปธนาคาร ไม่มีค่าธรรมเนียมจากเรา โอนมัดจำไปที่หมายเลข PayID ด้านล่าง ชื่อบัญชีต้องตรงทุกตัวอักษร รายละเอียดสำหรับคัดลอกอยู่ที่หน้าจองด้วย',
  'pricing.payid.account': 'ชื่อบัญชี',
  'pricing.card.intro': 'สะดวกจ่ายด้วยบัตร? จ่ายผ่าน Visa/Mastercard ได้เช่นกัน',
  'pricing.card.cta': 'จ่ายด้วยบัตร',
  'pricing.card.fee':
    'เปิดฟอร์มบัตร Square เดียวกับหน้าจอง หลังจากเลือกทริป — มีค่าธรรมเนียมบัตร 2% โอน PayID ไม่มีค่าธรรมเนียม',
  'pricing.ways.title': 'วิธีชำระเงิน',
  'pricing.ways.intro':
    'เปรียบเทียบบัตร Afterpay และ PayID — PayID คือตัวเลือกที่ไม่มีค่าธรรมเนียมจากเรา',
  'pricing.ways.card.title': 'บัตร (Visa / Mastercard)',
  'pricing.ways.card.body':
    'ชำระผ่าน Square อย่างปลอดภัย รับ Visa และ Mastercard รวมบัตรที่ออกในไทย มีค่าธรรมเนียม 2% ที่หน้าชำระ และแสดงให้เห็นชัดก่อนจ่าย',
  'pricing.ways.card.fee': 'ค่าธรรมเนียม 2%',
  'pricing.ways.afterpay.title': 'Afterpay',
  'pricing.ways.afterpay.body':
    'แบ่งจ่าย 4 งวดผ่าน Square ไม่มีค่าธรรมเนียมเพิ่มจากเรา',
  'pricing.ways.afterpay.fee': 'ไม่มีค่าธรรมเนียมเพิ่ม',
  'pricing.ways.afterpay.link': 'วิธีใช้ Afterpay',
  'afterpay.badge.alt': 'Afterpay — รับชำระที่นี่',
  'afterpay.legal':
    'Late fees, eligibility criteria and T&Cs apply. Afterpay Australia Pty Ltd Australian Credit Licence 527911.',
  'pricing.ways.payid.title': 'PayID',
  'pricing.ways.payid.body':
    'โอนธนาคารในออสเตรเลียแบบทันที ไม่มีค่าธรรมเนียมจากเรา — รายละเอียดอยู่ที่ส่วน PayID ด้านล่าง',
  'pricing.ways.payid.fee': 'ไม่มีค่าธรรมเนียม',
  'pricing.cancel.title': 'นโยบายการยกเลิกและคืนเงิน',
  'pricing.cancel.intro':
    'Trip2Talk รับชำระผ่าน PayID (AUD) โดยมัดจำก่อนเดินทาง ราคาทั้งหมดเป็นดอลลาร์ออสเตรเลีย',
  'pricing.cancel.col.condition': 'เงื่อนไข',
  'pricing.cancel.col.outcome': 'ผลลัพธ์',
  'pricing.cancel.rule.1.condition': 'ยกเลิกล่วงหน้า 10 วันขึ้นไป',
  'pricing.cancel.rule.1.outcome': 'เลื่อนทริปหรือเก็บเครดิตสำหรับทริปถัดไป',
  'pricing.cancel.rule.2.condition': 'ยกเลิกล่วงหน้า 3–9 วัน',
  'pricing.cancel.rule.2.outcome': 'โอนสิทธิ์ให้ผู้อื่นเดินทางแทนเท่านั้น — ไม่คืนเงินสด',
  'pricing.cancel.rule.3.condition': 'ยกเลิกล่วงหน้า 0–2 วัน',
  'pricing.cancel.rule.3.outcome': 'ไม่คืนเงินทุกกรณี รวมมัดจำ',
  // กรณี Trip2Talk จัดทริปไม่ได้ ให้ลูกค้าเลือกแบบเดียวกับหน้า /cancellation
  'pricing.cancel.rule.4.condition': 'สภาพอากาศ หรือเหตุที่ทำให้จัดทริปไม่ได้',
  'pricing.cancel.rule.4.outcome': 'ลูกค้าเลือกได้ รับเงินคืนเต็มจำนวนที่จ่ายแล้ว หรือเก็บเป็นเครดิต',
  'pricing.cancel.rule.5.condition': 'จำนวนคนไม่ถึงขั้นต่ำ',
  'pricing.cancel.rule.5.outcome': 'ลูกค้าเลือกได้ รับเงินคืนเต็มจำนวนที่จ่ายแล้ว หรือเก็บเป็นเครดิต',
  'calendar.value.badge': 'จองมั่นใจ',
  'calendar.value.heading.line1': 'เลิกเดาสุ่มวันเดินทาง',
  'calendar.value.heading.line2': 'จองแบบมั่นใจ',
  'calendar.value.negative.1': 'ไม่รู้ว่าคนจะครบกลุ่มไหม',
  'calendar.value.negative.2': 'เช็ควันว่างยาก',
  'calendar.value.negative.3': 'ที่นั่งเต็มแล้วไม่รู้ล่วงหน้า',
  'calendar.value.negative.4': 'ราคาไม่ชัดเจน',
  'calendar.value.negative.5': 'ไม่มีปฏิทินรวมดูทริป',
  'calendar.value.positive.1': 'ปฏิทินเดียวเห็นที่นั่งจริง',
  'calendar.value.positive.2': 'ราคาชัดเจน',
  'calendar.value.positive.3': 'ที่นั่งอัปเดตเรียลไทม์',
  'calendar.value.positive.4': 'กลุ่มเล็กยืนยันแล้ว',
  'calendar.value.positive.5': 'จองออนไลน์ได้ทันที',
  'calendar.photo.eyebrow': 'ทุกทริปมีช่างภาพมืออาชีพ',
  'calendar.photo.heading.line1': 'ไปตัวเปล่า',
  'calendar.photo.heading.line2': 'กลับมาพร้อมรูปสวยเป็นร้อย',
  'calendar.photo.sub':
    'ช่างภาพมืออาชีพประสบการณ์กว่า 10 ปี เป็นทั้ง Trip Leader และคนขับทุกทริป — แค่มาแล้วถ่าย',
  'calendar.photo.feature.1.title': 'ช่างภาพมืออาชีพ',
  'calendar.photo.feature.1.desc': 'ไปด้วยทุกทริป ทุกกลุ่ม ไม่มีค่าใช้จ่ายเพิ่ม',
  'calendar.photo.feature.2.title': 'Trip Leader + คนขับ',
  'calendar.photo.feature.2.desc': 'ช่างภาพคนเดียวเป็นทั้งผู้นำทริปและคนขับ — ประสบการณ์กว่า 10 ปี',
  'calendar.photo.feature.3.title': 'ได้ไฟล์ภาพความละเอียดสูง',
  'calendar.photo.feature.3.desc': 'รูปไฟล์เต็ม พร้อมโพสต์ตั้งแต่ทริปยังไม่จบ',
  'calendar.trips.badge': 'เปิดจองแล้ว',
  'calendar.banner.title': 'ทุกทริปมีช่างภาพมืออาชีพ',
  'calendar.banner.sub': 'ช่างภาพหนึ่งคนเป็นทั้ง Trip Leader และคนขับตลอดทริป',
  'calendar.empty': 'ไม่มีทริปในเดือนนี้',
  'calendar.moreDestinations': 'ทริปอื่นๆ ที่น่าสนใจ',
  'calendar.weekday.mon': 'จ.',
  'calendar.weekday.tue': 'อ.',
  'calendar.weekday.wed': 'พ.',
  'calendar.weekday.thu': 'พฤ.',
  'calendar.weekday.fri': 'ศ.',
  'calendar.weekday.sat': 'ส.',
  'calendar.weekday.sun': 'อา.',
  'gallery.empty': 'ยังไม่มีรูปในแกลเลอรี',
  'gallery.emptyCategory': 'ไม่มีรูปในหมวดนี้',
  'gallery.exampleAlbum': 'อัลบั้มตัวอย่างจากพี่แสนและทีม',
  'gallery.inspiration': 'แรงบันดาลใจ',
  'gallery.authenticity':
    'ทุกภาพในหน้านี้คือภาพจริง ถ่ายโดยช่างภาพของ Trip2Talk เองในทริปจริง ไม่ใช่ภาพสต็อก',
  'photoGuide.back': 'กลับไปหน้าคลังเคล็ดลับ',
  'photoGuide.hub.badge': 'มาเรียนรู้และฝึกฝนไปด้วยกัน',
  'photoGuide.hub.title': 'คลังเคล็ดลับถ่ายภาพ',
  'photoGuide.hub.subtitle': 'คู่มือโพส กล้อง มือถือ — และวีซ่า NZ',
  'photoGuide.readGuide': 'อ่านคู่มือ →',
  'photoGuide.hub.albumTitle': 'อัลบั้มรูปจากพี่แสน',
  'photoGuide.hub.albumSub': 'รูปคัดสรรจากทริปที่ผ่านมา — ลากหรือดูสไลด์ด้านล่าง',
  'photoGuide.hub.dragHint': '↔ ลากเพื่อดูอัลบั้ม',
  'photoGuide.swipeMore': 'ปัดเพื่อดูเพิ่ม →',
  'photoGuide.fromTheRoad': 'จากทริปจริง',
  'photoGuide.posing.eyebrow': 'คลังเคล็ดลับ · โพสท่า',
  'photoGuide.posing.title': 'คู่มือโพสท่า & แต่งตัว',
  'photoGuide.posing.sub':
    'สำหรับลูกทริปที่ชอบอยู่หน้ากล้อง — ดูอัลบั้มตัวอย่างก่อน แล้วตามด้วยท่าโพสและโทนเสื้อผ้าตามฤดูกาล',
  'photoGuide.posing.posesTitle': 'ท่าโพสแนะนำจากช่างภาพ',
  'photoGuide.posing.seasonTitle': 'โทนเสื้อผ้าตามฤดูกาล',
  'photoGuide.posing.seasonSub':
    'จับคู่กับทริปจริงของ Trip2Talk ให้ชุดเข้ากับวิวที่คุณจะถ่าย',
  'photoGuide.posing.quote':
    '“ไม่ต้องพยายามเป็นนางแบบ — พยายามให้ดูเหมือนวันที่สนุกที่สุดของทริป นั่นคือภาพที่คนหยุดเลื่อนดู”',
  'photoGuide.posing.quoteBy': 'ช่างภาพหลักของ Trip2Talk',
  'photoGuide.camera.eyebrow': 'คลังเคล็ดลับ · ตั้งค่ากล้อง',
  'photoGuide.camera.title': 'คู่มือตั้งค่ากล้อง',
  'photoGuide.camera.sub':
    'ค่าเริ่มต้นสำหรับมือใหม่พก DSLR/mirrorless — จากแสงเช้าถึงดาว ทางช้างเผือก และแสงใต้ในทริป NZ & แทสเมเนีย',
  'photoGuide.camera.examples': 'ตัวอย่างภาพจากทริปของพี่แสน',
  'photoGuide.camera.table.scene': 'ช่วงเวลา/ฉาก',
  'photoGuide.camera.table.aperture': 'รูรับแสง (f)',
  'photoGuide.camera.table.shutter': 'ชัตเตอร์',
  'photoGuide.camera.table.iso': 'ISO',
  'photoGuide.camera.table.notes': 'หมายเหตุ',
  'photoGuide.camera.disclaimer':
    'เป็นค่าเริ่มต้นเท่านั้น ปรับตามเลนส์และกล้องของแต่ละคน',
  'photoGuide.camera.gear': 'อุปกรณ์เบื้องต้นที่ควรมี',
  'photoGuide.camera.metering.title': 'โหมดวัดแสง',
  'photoGuide.camera.metering.intro':
    'เลือกโหมดวัดแสงให้ถูก กล้องจะอ่านแสงต่างกันไป นี่คือ 5 โหมดที่ใช้บ่อยที่สุด',
  'photoGuide.camera.metering.bestFor': 'เหมาะกับ',
  'photoGuide.camera.metering.menu': 'เส้นทางเมนู',
  'photoGuide.camera.metering.swipe': 'ปัดดูโหมดถัดไป →',
  'photoGuide.mobile.eyebrow': 'คลังเคล็ดลับ · มือถือ',
  'photoGuide.mobile.title': 'คู่มือถ่ายภาพด้วยมือถือ',
  'photoGuide.mobile.sub':
    'ไม่ต้องมีอุปกรณ์เพิ่ม — เทคนิคทิวทัศน์และพอร์ตเทรตที่ลูกทริปใช้ได้แค่ด้วยมือถือ',
  'photoGuide.mobile.landscape': 'ถ่ายวิว',
  'photoGuide.mobile.portrait': 'ถ่ายคน',
  'photoGuide.mobile.angles.eyebrow': 'ระหว่างทริป',
  'photoGuide.mobile.angles.title': 'มุมถ่ายที่ควรลอง',
  'photoGuide.mobile.angles.intro':
    'ก่อนถึงแต่ละจุดถ่ายภาพ รู้จัก 8 มุมนี้ไว้ก่อน — ช่างภาพจะบอกชื่อมุม แล้วคุณจะรู้ทันทีว่าต้องทำอะไร',
  'photoGuide.mobile.angles.tip': 'เคล็ดลับ',
  'photoGuide.mobile.angles.cta.eyebrow': 'ทริปแนะนำ',
  'photoGuide.mobile.angles.cta.title': 'อยากถ่ายภาพแบบนี้ที่ไหนดี?',
  'photoGuide.mobile.angles.cta.sub':
    'เลือกทริปที่เหมาะกับสไตล์ภาพที่คุณชอบ มีช่างภาพมืออาชีพพาไปยังจุดถ่ายภาพที่ดีที่สุด',
  'photoGuide.mobile.angles.cta.button': 'เลือกทริปของคุณ →',
  'photoGuide.follow': 'ติดตามเรา',
  'photoGuide.nzVisa.eyebrow': 'คลังเคล็ดลับ · วีซ่า NZ',
  'photoGuide.nzVisa.title': 'วีซ่านักท่องเที่ยวนิวซีแลนด์ — สิ่งที่ผู้ถือพาสปอร์ตไทยต้องรู้',
  'photoGuide.nzVisa.sub':
    'ผู้ถือพาสปอร์ตไทยต้องขอวีซ่านักท่องเที่ยวนิวซีแลนด์แบบเต็มรูปแบบ (ไม่ใช่ NZeTA)',
  'photoGuide.nzVisa.body':
    'เอกสารที่มักต้องใช้ ได้แก่ ใบสมัคร พาสปอร์ต หลักฐานการเงินที่เพียงพอสำหรับการเดินทาง ตั๋วเดินทางไป-กลับ และวัตถุประสงค์การเดินทางที่ชัดเจน — จำนวนเงินและเอกสารที่ต้องใช้อาจเปลี่ยนแปลงและขึ้นอยู่กับสถานการณ์แต่ละคน กรุณาตรวจสอบรายการล่าสุดจากเว็บไซต์ Immigration New Zealand ทางการก่อนสมัครเสมอ แผนการเดินทางจาก Trip2Talk สามารถใช้เป็นหลักฐานประกอบการยื่นวีซ่าได้ — แจ้งทีมงานเพื่อขอสำเนา หากต้องการให้ทีมงานช่วยขอวีซ่าออนไลน์ให้ คิดค่าบริการเพิ่ม $100 AUD บวกค่าวีซ่าจริง',
  'photoGuide.nzVisa.processTitle': 'ภาพรวมขั้นตอน',
  'photoGuide.nzVisa.process':
    'ขั้นตอนขอวีซ่านักท่องเที่ยวมีการสมัครออนไลน์ อัปโหลดเอกสาร และใช้เวลาพิจารณาที่แตกต่างกันไป แนะนำให้เริ่มดำเนินการอย่างน้อย 6-8 สัปดาห์ก่อนเดินทาง ขั้นตอนและรายการเอกสารล่าสุดดูได้จากเว็บไซต์ Immigration New Zealand ทางการ (ลิงก์ด้านบน)',
  'photoGuide.nzVisa.disclaimer':
    'ค่าธรรมเนียมและเงื่อนไขอาจเปลี่ยนแปลง กรุณาตรวจสอบข้อมูลล่าสุดจากเว็บไซต์ Immigration New Zealand ทางการก่อนสมัครเสมอ',
  'photoGuide.nzVisa.officialCta': 'เว็บไซต์ทางการ →',
  'photoGuide.nzVisa.videoTitle': 'ดูวิดีโอ: ขั้นตอนขอวีซ่าแบบละเอียด (ภาษาไทย)',
  'photoGuide.nzVisa.videoCredit': 'วิดีโอโดยช่อง Gograph Journey บน YouTube',
  'photoGuide.nzVisa.videoNote':
    'วิดีโอนี้เป็นคำแนะนำจากผู้ใช้ทั่วไป ไม่ใช่ช่องทางทางการของรัฐบาล กรุณาตรวจสอบข้อมูลกับเว็บไซต์ Immigration New Zealand ทางการเสมอ',
  'favorites.saved': 'บันทึกไว้',
  'favorites.savedTripsLabel': 'ทริป',
  'trips.suggested': 'ทริปที่คุณอาจสนใจ',
  'account.guestBadge': 'บัญชีผู้เยี่ยมชม Trip2Talk',
  'account.guestSub': 'จองแบบแขก — ไม่ต้องล็อกอิน',
  'account.language': 'ภาษา',
  'about.positioning': 'เราคือใคร',
  'about.page.eyebrow': 'เรื่องราวของเรา',
  'about.page.title': 'เกี่ยวกับ Trip2Talk',
  'about.hero.heading': 'เราคือช่างภาพ — คุณคือนางเอกของเฟรม',
  'about.hero.story':
    'เราไม่ใช่บริษัททัวร์ ทุกทริปของ Trip2Talk คือแพ็กเกจถ่ายภาพเป็นหลัก การท่องเที่ยวเป็นเรื่องรอง — ธรรมชาติคือสตูดิโอในช่วงโกลเด้นอาวร์ บลูอาวร์ และช่วงออโรร่า พร้อมช่างภาพมืออาชีพหนึ่งคนที่เป็นทั้ง Trip Leader และคนขับตลอดทริป กลุ่มเล็ก (สูงสุด 6 คน) และเราจะสอนให้คุณถ่ายเองได้ด้วย กลับบ้านไปพร้อมภาพสวยและสกิลใหม่',
  'about.hero.stat.trips': 'ทริป',
  'about.hero.stat.photographers': 'ช่างภาพ',
  'about.hero.stat.travelers': 'นักเดินทาง',
  'about.saen.bio':
    'สวัสดีครับ ผม \'แสน\' จุดเริ่มต้นของผมมาจากการหลงใหลและฝึกฝนการถ่ายภาพแลนด์สเคปด้วยตัวเองในซิดนีย์ จนได้มารวมตัวกับน้องๆ ที่รักการถ่ายภาพเหมือนกันและเปิดเพจ Trip2Talk ขึ้นมา\n\nตั้งแต่ปี 2019 เป็นต้นมา ผมได้ก้าวเข้าสู่วงการถ่ายภาพพอร์ตเทรตและพรีเวดดิ้งอย่างเต็มตัว สั่งสมประสบการณ์และความมั่นใจผ่านการรับงานถ่ายภาพระดับไฮเอนด์ โดยได้เก็บบันทึกรอยยิ้มของบ่าวสาวมาแล้วกว่า 100 คู่ ท่ามกลางวิวทิวทัศน์ที่สวยงามที่สุดของออสเตรเลียและซิดนีย์\n\nมาวันนี้ ผมได้ผสมผสานทักษะทั้งสองโลกเข้าด้วยกัน—ทั้งการดึงเสน่ห์ของตัวบุคคลแบบงานเวดดิ้ง และความอลังการของงานแลนด์สเคป สำหรับผม **ธรรมชาติคือสตูดิโอที่กว้างและว้าวที่สุดในโลก** ผมจึงตั้งใจสร้างแอปพลิเคชันและแพ็กเกจทริปส่วนตัวนี้ขึ้นมา เพื่อพาทั้งคนไทยในออสเตรเลียและจากเมืองไทย ออกไปท่องโลกและเก็บภาพความทรงจำระดับมาสเตอร์พีซกลับไปครับ',
  'about.awards.heading': 'รางวัลและสื่อ',
  'about.awards.stat': 'รางวัลบรอนซ์ 5 รางวัล — Focus Awards 2016',
  'about.awards.cat.seascape': 'ทิวทัศน์ทะเล (×2)',
  'about.awards.cat.bw': 'ขาวดำ (×1)',
  'about.awards.cat.creative': 'Creative (×2)',
  'about.awards.gallery': 'ภาพที่ได้รับรางวัล',
  'about.awards.press.heading': 'สื่อ',
  'about.awards.press.1.name': 'นิตยสาร FOTOINFO',
  'about.awards.press.1.context': 'ตุลาคม 2014',
  'about.awards.press.2.name': 'Photo News (จีน)',
  'about.awards.press.2.context': 'ฟีเจอร์ภาพท้องฟ้ายามค่ำคืนและ star trail',
  'about.awards.press.3.name': 'ไทยสวัสดี',
  'about.awards.press.3.context': 'ฟีเจอร์ซิดนีย์โอเปร่าเฮาส์ เทศกาล Vivid มกราคม 2023',
  'about.ploy.bio':
    'สวัสดีค่ะ พลอยนะคะ จุดเริ่มต้นของพลอยกับ Trip2Talk ต้องบอกว่าเริ่มมาจากการเป็น "ลูกทริป" ของพี่แสนมาก่อนค่ะ\n\nพลอยเป็นคนที่รักการเดินทางมากๆ แต่สิ่งที่ทำให้ประทับใจจนถอนตัวไม่ขึ้น คือความใส่ใจในการเฟ้นหาโลเคชันสวยๆ มุมมองแปลกใหม่แบบ Unseen และการจัดสรรเวลาแสงที่ทำให้ภาพออกมาสมบูรณ์แบบที่สุด จากความหลงใหลในการท่องเที่ยวและการถ่ายภาพในวันนั้น ทำให้พลอยตัดสินใจก้าวเข้ามาเป็นคู่หูร่วมทีม Trip2Talk อย่างเต็มตัว\n\nมาวันนี้ในฐานะแอดมินและผู้ประสานงานทริป พลอยจะคอยดูแลอยู่เบื้องหลัง ตั้งแต่การจัดการคิวจอง ไปจนถึงการบรีฟเตรียมความพร้อมให้กับลูกทริปทุกคนก่อนออกเดินทาง พลอยพร้อมดูแลทุกรายละเอียด เพื่อให้ทุกคนมั่นใจว่าจะได้รับประสบการณ์การเดินทางที่ราบรื่น สนุก และน่าประทับใจ... เหมือนกับทริปแรกที่พลอยเคยได้รับค่ะ',
  'about.whatToKnow.title': 'สิ่งที่ควรรู้',
  'about.whatToKnow.body':
    'เราไม่ใช่บริษัททัวร์ บริการของเราคือ Photo Trip — เน้นการเดินทางเพื่อถ่ายภาพเป็นหลัก ที่พักเป็นแบบ Hostel/Backpacker/Motel เน้นสะอาดปลอดภัย หากต้องการอัปเกรดห้องพักส่วนตัวสามารถแจ้งและจ่ายเพิ่มได้ อาหารไม่รวมในแพ็กเกจ',
  'about.contact.studio': 'สตูดิโอ',
  'about.contact.hours': 'จันทร์–ศุกร์ 10:00–17:00',
  'about.contact.footer': 'ABN 81 951 461 769 · Chapter 99 Photography',
  'about.stats.heading.line1': 'เกี่ยวกับ',
  'about.stats.heading.line2': 'ทีมงานของเรา',
  'about.stats.intro':
    'Trip2Talk คือแบรนด์ทริปถ่ายภาพสำหรับคนไทยในออสเตรเลีย — กลุ่มเล็ก ช่างภาพจริง และการเดินทางที่น่าจดจำ',
  'about.stats.1.label': 'ทริป',
  'about.stats.1.desc': 'ทริปถ่ายภาพกลุ่มเล็กทั่วออสเตรเลียและนิวซีแลนด์',
  'about.stats.2.label': 'กลุ่มเล็ก',
  'about.stats.2.desc': 'ทุกทริปเป็นกลุ่มเล็กเสมอ ไม่ใช่ทัวร์บัสใหญ่',
  'about.stats.3.label': 'ช่างภาพ',
  'about.stats.3.desc': 'ช่างภาพมืออาชีพท้องถิ่นทุกทริป',
  'about.destinations': 'จุดหมายของเรา',
  'about.oshc': 'OSHC และวีซ่า',
  'about.contact': 'ติดต่อ',
  'about.crew': 'พบกับ Saen',
  'about.tips': 'เคล็ดลับ — ล่าแสงออโรร่า',
  'waiver.title': 'เอกสารยินยอม',
  'waiver.signName': 'พิมพ์ชื่อ-นามสกุลเป็นลายเซ็นดิจิทัล',
  'waiver.alreadySubmitted': 'ส่งเอกสารยินยอมแล้ว',
  'quote.title': 'ใบเสนอราคา — วันทริปเพิ่ม',
  'quote.subtitle': 'ต้องชำระยอดเต็มตามใบเสนอราคาอย่างน้อย 10 วันก่อนวันเดินทาง',
  'quote.extraDays': 'จำนวนวันเพิ่ม',
  'quote.price': 'ยอดที่ต้องชำระ (ส่วนต่างราคา)',
  'quote.deadline': 'กำหนดชำระ',
  'quote.note': 'รายละเอียดวันที่เพิ่มรวมอะไรบ้าง',
  'quote.payNow': 'ชำระตอนนี้',
  'quote.payFull': 'ต้องโอนยอดเต็มตามใบเสนอราคาภายในกำหนด ไม่รับชำระบางส่วน',
  'quote.noOnSite':
    'ถ้าไม่ชำระภายในกำหนด ส่วนขยายจะถูกยกเลิกอัตโนมัติ ทริปกลับเป็นจำนวนวันเดิมที่จองไว้ — ไม่มีการต่อรองหน้างาน',
  'quote.expired':
    'ใบเสนอราคานี้เลยกำหนดแล้วและยังไม่ชำระ วันเพิ่มถูกยกเลิก ทริปของคุณยังเป็นจำนวนวันเดิมตามที่จอง',
  'quote.cancelled': 'เจ้าหน้าที่ Trip2Talk ยกเลิกใบเสนอราคานี้แล้ว',
  'quote.paid': 'ชำระแล้ว ทริปของคุณขยายตามจำนวนวันในใบเสนอราคา',
  'quote.payidHint':
    'โอนยอดเต็มตามใบเสนอราคาผ่าน PayID ใส่เลขที่จองในรายละเอียดการโอน แล้วส่งสลิปให้ Trip2Talk',
  'quote.invalid': 'ลิงก์ใบเสนอราคาไม่ถูกต้อง ขอลิงก์ใหม่จากเจ้าหน้าที่ Trip2Talk',
  'quote.loading': 'กำลังโหลดใบเสนอราคา…',
  'quote.afterpay': 'ชำระด้วยบัตร / Afterpay (Square)',
  'safety.title': 'ข้อมูลเพื่อความปลอดภัย',
  'safety.subtitle': 'สำหรับไกด์ใช้ตอนฉุกเฉิน — กรอกสั้นๆ พอ',
  'safety.emergencyName': 'ชื่อผู้ติดต่อฉุกเฉิน',
  'safety.emergencyPhone': 'เบอร์ผู้ติดต่อฉุกเฉิน',
  'safety.allergies': 'แพ้อาหาร / สาร',
  'safety.allergies.ph': 'เช่น ถั่วลิสง หรือ none',
  'safety.medical': 'โรคประจำตัว',
  'safety.medical.ph': 'เช่น หอบหืด หรือ none',
  'safety.insuranceProvider': 'บริษัทประกันการเดินทาง',
  'safety.insuranceProvider.ph': 'ชื่อบริษัท',
  'safety.insurancePolicy': 'เลขกรมธรรม์',
  'safety.insurancePolicy.ph': 'เลขกรมธรรม์ / สมาชิก',
  'safety.otherNotes': 'อื่นๆ ที่ควรรู้',
  'safety.otherNotes.ph': 'เช่น ว่ายน้ำไม่ได้ กลัวความสูง มีข้อจำกัดการเคลื่อนไหว',
  'safety.emergencyRequired': 'ต้องกรอกชื่อและเบอร์ผู้ติดต่อฉุกเฉิน',
  'safety.insuranceType': 'ประเภทประกัน',
  'safety.oshcMembership': 'เลขสมาชิก OSHC',
  'safety.oshcRiskRequired': 'กรุณายืนยันการรับทราบความเสี่ยง OSHC',
  'safety.travelProvider': 'บริษัทประกันการเดินทาง',
  'safety.travelPolicy': 'เลขกรมธรรม์ประกันเดินทาง',
  'safety.flightToggle': 'ให้ทีมจองตั๋วบินให้',
  'safety.flightNzNote':
    'หนังสือเดินทางและสัญชาติจำเป็นสำหรับเที่ยวบิน NZ เท่านั้น — ไม่ต้องใช้สำหรับบินในออสฯ',
  'safety.flightFirst': 'ชื่อจริงตามพาสปอร์ต',
  'safety.flightLast': 'นามสกุลตามพาสปอร์ต',
  'safety.flightDob': 'วันเกิด',
  'safety.flightPassport': 'เลขหนังสือเดินทาง',
  'safety.flightNationality': 'สัญชาติ',
  'safety.flightFf': 'เลขสมาชิกสายการบิน (ถ้ามี)',
  'confirm.title': 'สรุปการยืนยันการจอง',
  'confirm.subtitle': 'เช็กลิสต์การจอง — ไม่รวมใบกำกับภาษี',
  'confirm.noInvoice':
    'ไม่มีใบกำกับภาษีในหน้านี้ — ส่งแยกตามแต่ละครั้งที่ชำระ',
  'confirm.nextTitle': 'ขั้นตอนถัดไป',
  'confirm.next.1': 'โอนมัดจำผ่าน PayID แล้วส่งสลิปทาง Facebook',
  'confirm.next.card.1':
    'เราได้รับมัดจำบัตรผ่าน Square แล้ว ไม่ต้องโอน PayID หรือส่งสลิป',
  'confirm.next.card.pending':
    'ชำระมัดจำด้วยบัตรผ่าน Square — การจองนี้ไม่ต้องส่งสลิป PayID',
  'confirm.next.afterpay.1':
    'เราได้รับชำระ Afterpay ผ่าน Square แล้ว Afterpay จะเก็บงวดที่เหลือตามกำหนดของ Afterpay ไม่ต้องโอน PayID',
  'confirm.next.card.remaining':
    'ยอดคงเหลือของทริป: {amount} (นับมัดจำแล้ว ไม่รวมค่าธรรมเนียมบัตร 2%)',
  'confirm.next.2': 'เรายืนยันที่นั่งและเชิญเข้ากลุ่มแชททริป',
  'confirm.next.3': 'ก่อนเดินทาง ดู Trip Prep สำหรับของที่ต้องเตรียมและจุดนัดพบ',
  'confirm.check.deposit': 'ชำระมัดจำแล้ว',
  'confirm.check.waiver': 'ลงนาม waiver แล้ว',
  'confirm.check.safety': 'มีข้อมูลความปลอดภัยแล้ว',
  'confirm.check.facebook': 'ทัก Facebook หาเรา',
  'confirm.download': 'ดาวน์โหลดสรุป (PNG)',
  'confirm.email': 'เปิด Gmail เพื่อแชร์',
  'confirm.open': 'เปิดสรุปการยืนยัน',
  'staff.safety.quickView': 'ข้อมูลฉุกเฉินวันทริป',
  'staff.safety.none': 'ไม่มีบันทึกความปลอดภัย',
  'staff.safety.allergies': 'แพ้',
  'staff.safety.medical': 'สุขภาพ',
  'staff.safety.insurance': 'ประกัน',
  'staff.safety.notes': 'หมายเหตุ',
  'staff.payments.title': 'การชำระของลูกค้า',
  'staff.payments.search': 'ค้นหาด้วยชื่อลูกค้า',
  'staff.payments.progress': 'ความคืบหน้างวด',
  'staff.payments.add': 'เพิ่มงวด',
  'staff.payments.markPaid': 'บันทึกว่าจ่ายแล้ว',
  'staff.income.title': 'รายได้ (งวดที่จ่ายแล้ว)',
  'lang.toggle': 'EN',
  'validation.email': 'กรุณากรอกอีเมลที่ถูกต้อง',
  'validation.phone': 'ใช้รูปแบบมือถือออสเตรเลีย: 04XX XXX XXX',
  'validation.required': 'กรุณากรอกข้อมูลนี้',
  'validation.waiverClauses': 'กรุณายอมรับข้อตกลงทั้งหมด',
  'booking.rlsError': 'ไม่สามารถบันทึกการจองได้ กรุณาติดต่อ Trip2Talk ทาง Messenger',
  'booking.seatsFull': 'ที่นั่งเต็มแล้วครับ กรุณาเลือกทริปอื่น',
  'pin.locked': 'ลองใหม่ใน',
  'pin.invalid': 'PIN ไม่ถูกต้อง',
  'pin.connection': 'เชื่อมต่อไม่สำเร็จ',
  'pin.welcome': 'ยินดีต้อนรับกลับมา!',
  'toast.bookingSuccess': 'ส่งการจองสำเร็จ!',
  'toast.bookingFailed': 'การจองล้มเหลว กรุณาลองใหม่',
  'toast.paymentUpdated': 'อัปเดตสถานะการชำระเงินแล้ว',
  'toast.paymentFailed': 'อัปเดตสถานะไม่สำเร็จ',
  'contact.findUs': 'ติดต่อเรา',
  'contact.facebook': 'Facebook',
  'contact.facebook.sub': 'ติดตามเราได้ที่นี่',
  'contact.messenger': 'Messenger',
  'contact.messenger.sub': 'แชทกับเรา',
  'contact.email': 'อีเมล',
  'contact.email.sub': 'ส่งข้อความถึงเรา',
  'contact.phone': 'โทร',
  'contact.phone.sub': '0452 044 382',
  'contact.line': 'Line',
  'contact.line.sub': 'เพิ่มเพื่อนบน Line',
  'contact.googleReviews': 'Google Reviews',
  'contact.googleReviews.sub': 'ดูรีวิวจากลูกค้า',
  'footer.tagline.line1': 'ทริปถ่ายภาพส่วนตัว,',
  'footer.tagline.line2': 'นำโดยช่างภาพจริง.',
  'footer.social.label': 'ติดตามเรา!',
  'footer.lucky.text': 'จองเลย!',
  'footer.nav.title1': 'เมนู',
  'footer.nav.title2': 'ข้อมูล',
  'footer.nav.title3': 'ติดต่อเรา',
  'footer.info.terms': 'เงื่อนไขการใช้งาน',
  'footer.info.privacy': 'นโยบายความเป็นส่วนตัว',
  'footer.info.cancellation': 'นโยบายการยกเลิก',
  'footer.info.payment': 'วิธีการชำระเงิน',
  'footer.info.help': 'ช่วยเหลือ',
  'footer.info.contact': 'ติดต่อเรา',
  'footer.info.portal': 'พอร์ทัลพนักงาน',
  'footer.bottom.cta.line1': 'มีคำถามเพิ่มเติม?',
  'footer.bottom.cta.line2': 'ทักทายสอบถามรายละเอียดเพิ่มเติมที่ FB Messenger',
  'footer.subscribe.placeholder': 'กรอกอีเมลของคุณ',
  'footer.subscribe.button': 'เปิดเพจ Trip2Talk',
  'footer.subscribe.toast': 'ขอบคุณ! เราจะติดต่อกลับเร็วๆ นี้',
  'footer.copyright': '© 2025 Trip2Talk. สงวนลิขสิทธิ์.',
  'nav.discover': 'Discover',
  'nav.experience': 'Experience',
  'nav.packages': 'แพ็กเกจ',
  'nav.thePro': 'The Pro',
  'nav.appTabs': 'แท็บแอป',
  'discover.hello': 'สวัสดีนักเดินทาง,',
  'discover.helloNamed': 'สวัสดี {name},',
  'discover.headline': '101 มุมกล้อง',
  'discover.tagline': 'แสงที่เราเก็บมาแล้ว',
  'discover.credit': 'โดยพี่แสน · ช่างภาพเดินทาง 10 ปี',
  'discover.spotCount': 'จุด {x}/101',
  'discover.search': 'ค้นหาพิกัด / สไตล์ภาพ',
  'discover.filter': 'กรองมุมถ่าย',
  'discover.chip.all': 'ทั้งหมด',
  'discover.chip.aurora': 'ออโรร่า',
  'discover.chip.portrait': 'พอร์ตเทรต',
  'discover.chip.nature': 'ธรรมชาติ',
  'discover.chip.landscape': 'วิว',
  'discover.chip.coastal': 'ชายฝั่ง',
  'discover.chip.night': 'กลางคืน',
  'discover.masterpiece': 'Masterpiece วันนี้',
  'discover.nearby': 'พิกัดแนะนำ',
  'discover.seeAll': 'ดูทั้งหมด',
  'discover.latest': 'ผลงานล่าสุดจากพี่แสน',
  'discover.mapTeaser': 'สำรวจพิกัดใกล้คุณ · {n} จุด',
  'discover.mapTeaserSub': '{n} จุด · แผนที่มุมงามทั้งหมด',
  'discover.loadMore': 'ดูจุดเพิ่มเติม',
  'discover.cta': 'อยากได้มุมนี้แต่ไม่อยากขับรถเอง? ให้ช่างภาพของเราพาไปสิ',
  'discover.ctaLead': 'อยากได้รูปมุมนี้แต่เดินทางลำบาก?',
  'discover.ctaBold': 'ให้ช่างภาพของเราพาไปสิ',
  'discover.feedCta.trip': 'ให้ช่างภาพของเราพาไปสิ',
  'discover.feedCta.allTrips': 'ดูทริปทั้งหมด',
  'discover.back': 'กลับ',
  'discover.favorite': 'บันทึกรายการโปรด',
  'discover.unfavorite': 'ลบออกจากรายการโปรด',
  'discover.openSpot': 'เปิดมุมถ่าย',
  'discover.emptyTitle': 'ไม่พบมุมถ่ายที่ตรงเงื่อนไข',
  'discover.emptyBody': 'ลองเปลี่ยนหมวด หรือล้างการค้นหา เพื่อดูมุมถ่ายอื่น',
  'discover.clearFilters': 'ล้างตัวกรอง',
  'hero.playVideo': 'เล่นวิดีโอหน้าแรก',
  'spot.back': 'กลับ',
  'spot.bestTime': 'เวลาที่ดีที่สุดในการถ่าย',
  'spot.morning': 'เช้า',
  'spot.evening': 'เย็น',
  'spot.night': 'กลางคืน',
  'spot.access': 'ไปยังไง',
  'spot.privateCar': 'รถส่วนตัว',
  'spot.publicTransport': 'ขนส่งสาธารณะ',
  'spot.gear': 'อุปกรณ์สำหรับมือใหม่',
  'spot.gearLandscape': 'วิวทิวทัศน์',
  'spot.gearPortrait': 'พอร์ตเทรต',
  'spot.openMaps': 'เปิดใน Google Maps',
  'spot.cta': 'ไปกับทริป Trip2Talk ที่พิกัดนี้',
  'spot.ctaSoon': 'ลิงก์แพ็กเกจทริปกำลังมา — พี่แสนกำลังยืนยันรหัสทริป',
  'spot.missing': 'มุมถ่ายนี้ยังไม่อยู่ในคลังข้อมูล',
  'spot.librarySoon': 'รายละเอียดเวลา เส้นทาง และอุปกรณ์สำหรับเฟรมนี้กำลังมาเร็วๆ นี้',
  'spot.drone': 'กฎโดรน',
  'spot.droneAllowed': 'บินโดรนได้',
  'spot.droneRestricted': 'บินโดรนแบบจำกัด',
  'spot.droneProhibited': 'ห้ามโดรน — ผิดกฎหมาย',
  'spots.title': 'พิกัดถ่ายภาพ',
  'spots.subtitle': '{n} จุดถ่ายภาพคัดสรร',
  'spots.viewMap': 'แผนที่',
  'spots.viewList': 'รายการ',
  'spots.sortNearest': 'ใกล้ซิดนีย์',
  'spots.sortPopular': 'ยอดนิยม',
  'spots.sortNewest': 'ใหม่ล่าสุด',
  'spots.navigate': 'นำทาง',
  'spots.tripCta': 'ไปกับ Trip2Talk',
  'spots.tips': 'เคล็ดลับ',
  'spots.cameraSettings': 'ค่ากล้อง',
  'spot.exampleShot': 'ภาพตัวอย่าง',
  'experience.badge': 'ประสบการณ์',
  'experience.title': 'เรื่องราวจากทริปถ่ายภาพ',
  'experience.body': 'เร็วๆ นี้ — รีลทริป ไฮไลท์รายวัน และโมเมนต์จากทริปจริง',
  'experience.back': 'กลับ Discover',
}

export const translations: Record<Lang, Map> = { en, th }

import $store from '../store'
import $router from '../router'
import { AuthService } from '@/services/auth.service'

/**
 * Current user state initialization
 * @WARN Must be always first in middleware chain
 */
export async function initCurrentUserStateMiddleware (to, from, next) {
  const currentUserId = $store.state.user.currentUser.id

  if (AuthService.hasToken() && !currentUserId) {
    try {
      await $store.dispatch('user/getCurrent')
      next()
    } catch (e) {
      console.log(e)
    }
  } else {
    next()
  }
}

/**
 * Check access permission to auth routes
 */
export function checkAccessMiddleware (to, from, next) {
  const currentUserId = $store.state.user.currentUser.id
  const isAuthRoute = to.matched.some(item => item.meta.isAuth)

  if (isAuthRoute && !currentUserId && to.name === 'products.view') {
    window.location = 'https://thescraptrader.com/testing/?api=' + to.params.id
    return
  }

  if (to.name === 'index' && currentUserId) $router.push({ name: 'dashboard' })

  if (to.name === 'login' && currentUserId) return next(false)
  if (to.name === 'register' && currentUserId) return next(false)

  if (isAuthRoute && currentUserId) return next()
  if (isAuthRoute) return next({ name: 'login' })
  next()
}

export function setPageTitleMiddleware (to, from, next) {
  const pageTitle = to.matched.find(item => item.meta.title)

  if (pageTitle) window.document.title = pageTitle.meta.title
  next()
}

/**
 * Check profile completion
 */
export function checkProfileMiddleware (to, from, next) {
  const isAuthRoute = to.matched.some(item => item.meta.isAuth)

  if (isAuthRoute) {
    if ((!$store.state.user.currentUser.first_name ||
      !$store.state.user.currentUser.last_name) &&
    to.name !== 'account.profile') {
      return next({ name: 'account.profile', params: { newAccount: true } })
    }
  }

  next()
}
